const { AssemblyAI } = require('assemblyai');
const fs = require('fs');
const Analysis = require('../models/Analysis');

const uploadAudio = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file uploaded' });
    }

    const client = new AssemblyAI({
      apiKey: process.env.ASSEMBLYAI_API_KEY
    });

    const audioUrl = req.file.path;

    const params = {
      audio: audioUrl,
      speaker_labels: true,
    };

    console.log("Transcribing with AssemblyAI...");
    const transcriptResponse = await client.transcripts.transcribe(params);

    if (transcriptResponse.status === 'error') {
      return res.status(500).json({ error: transcriptResponse.error });
    }

    const utterances = transcriptResponse.utterances || [];
    let processedTranscript = [];

    // Heuristic: If AssemblyAI lumps everything into one speaker, but text contains role keywords
    const uniqueSpeakers = new Set(utterances.map(u => u.speaker));
    const fullText = utterances.map(u => u.text).join(' ');

    if (uniqueSpeakers.size <= 1 && fullText.match(/(टीचर|स्टूडेंट्स|स्टूडेंट एक|Teacher|Student)/i)) {
      console.log("Applying Keyword-Based Heuristics for Diarization...");
      
      const totalAudioDuration = utterances.length > 0 ? utterances[utterances.length - 1].end - utterances[0].start : 1000;
      const timePerChar = fullText.length > 0 ? totalAudioDuration / fullText.length : 100;
      let currentTime = utterances.length > 0 ? utterances[0].start : 0;
      
      // Split text by roles
      const parts = fullText.split(/(टीचर|स्टूडेंट्स|स्टूडेंट एक|Teacher|Student)/i).filter(p => p.trim() !== '');
      let currentSpeaker = 'Teacher';

      for (let i = 0; i < parts.length; i++) {
        const part = parts[i].trim();
        if (part.match(/^(टीचर|स्टूडेंट्स|स्टूडेंट एक|Teacher|Student)$/i)) {
          currentSpeaker = (part.includes('टीचर') || part.includes('Teacher')) ? 'Teacher' : 'Student';
        } else {
          let cleanText = part.replace(/^[,:\s]+/, ''); // remove leading commas/colons
          if (cleanText.length > 0) {
            let duration = cleanText.length * timePerChar;
            processedTranscript.push({
              speaker: currentSpeaker,
              text: cleanText,
              start: currentTime,
              end: currentTime + duration
            });
            currentTime += duration;
          }
        }
      }
    } else {
      // Normal AssemblyAI Diarization
      processedTranscript = utterances.map(u => ({
        speaker: u.speaker === 'A' ? 'Teacher' : `Student (${u.speaker})`,
        text: u.text,
        start: u.start,
        end: u.end,
      }));
    }

    let teacherTalkTime = 0;
    let studentTalkTime = 0;
    let questionCount = 0;
    let studentResponseCount = 0;
    let previousSpeaker = null;

    processedTranscript.forEach(u => {
      // Count responses (if speaker changes to Student)
      if (u.speaker !== 'Teacher' && previousSpeaker === 'Teacher') {
        studentResponseCount++;
      }
      previousSpeaker = u.speaker;
      
      const duration = u.end - u.start;
      if (u.speaker === 'Teacher') {
        teacherTalkTime += duration;
      } else {
        studentTalkTime += duration;
      }

      if (u.text.includes('?')) {
        questionCount += (u.text.match(/\?/g) || []).length;
      }
    });

    const totalDuration = teacherTalkTime + studentTalkTime;
    const teacherDominanceRatio = totalDuration > 0 ? (teacherTalkTime / totalDuration) * 100 : 0;

    const metrics = {
      totalDuration,
      teacherTalkTime,
      studentTalkTime,
      teacherDominanceRatio: parseFloat(teacherDominanceRatio.toFixed(2)),
      questionCount,
      studentResponseCount
    };

    let summary = "The classroom was highly interactive.";
    if (teacherDominanceRatio > 80) {
      summary = "This session was highly teacher-dominated. The teacher spoke for most of the time, leaving little room for student participation.";
    } else if (teacherDominanceRatio < 40) {
      summary = "This session was highly student-led, with the majority of the talking time driven by the students.";
    } else {
      summary = "This session had a healthy balance of interaction between the teacher and students.";
    }

    const newAnalysis = new Analysis({
      filename: req.file.originalname,
      transcript: processedTranscript,
      metrics,
      summary
    });

    await newAnalysis.save();
    fs.unlinkSync(req.file.path);

    res.json(newAnalysis);

  } catch (error) {
    console.error("Error processing audio:", error);
    res.status(500).json({ error: 'Internal server error processing audio' });
  }
};

const getSessions = async (req, res) => {
  try {
    const sessions = await Analysis.find().sort({ createdAt: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching sessions' });
  }
}

module.exports = { uploadAudio, getSessions };
