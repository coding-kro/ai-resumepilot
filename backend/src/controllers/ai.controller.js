import { GoogleGenAI } from '@google/genai';
import { userModel } from '../models/user.model.js';
import {
  buildResumePrompt,
  generateInterviewPrompt,
  JobMatcherPrompt,
  ResumeAnalyserPrompt,
} from '../config/prompt.js';

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY_GEMINI });

export const analyseResponse = async (req, res) => {
  try {
    const { pdfBase64 } = req.body;

    if (!pdfBase64) {
      return res.status(400).json({
        success: false,
        message: 'PDF data is required ',
      });
    }

    const user = await userModel.findById(req.user?.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (!user.hasProAccess() && !user.canMakeRequest()) {
      return res.status(403).json({
        success: false,
        message: 'Upgrade your plan to continue',
      });
    }

    let response;
    const content = [
      {
        role: 'user',
        parts: [
          { text: ResumeAnalyserPrompt },
          {
            inlineData: {
              mimeType: 'application/pdf',
              data: pdfBase64.replace(/^data:application\/pdf;base64,/, ''),
            },
          },
        ],
      },
    ];

    try {
      response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: content,
      });
    } catch (error) {
      response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: content,
      });
    }

    const rawText = response.text?.replace(/```(?:json)?/g, '')?.trim();

    if (!rawText) {
      return res.status(500).json({
        success: false,
        message: 'AI returned empty response',
      });
    }

    let jsonResponse;
    try {
      jsonResponse = JSON.parse(rawText);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'AI returned invalid JSON',
        rawResponse: response.text,
      });
    }

    if (!user.hasProAccess()) {
      user.freeRequestsUsed += 1;
      await user.save();
    }

    res.json(jsonResponse);
  } catch (error) {
    console.error('Error in analyseResponse:', error.message);
    console.error(error.stack);
    res.status(500).json({
      success: false,
      message: 'Internal server Error',
    });
  }
};

export const jobMatcher = async (req, res) => {
  try {
    const { mode, skills, experience, pdfBase64 } = req.body;

    if (!mode) {
      return res.status(400).json({
        success: false,
        message: 'Mode is required',
      });
    }

    if (mode === 'manual' && (!skills?.length || !experience?.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Skills and experience are required',
      });
    }

    if (mode === 'resume' && !pdfBase64) {
      return res.status(400).json({
        success: false,
        message: 'PDF is required',
      });
    }

    const user = await userModel.findById(req.user?.id);

    if (!user) {
      return res.json({
        success: false,
        message: 'User not found',
      });
    }

    if (!user.hasProAccess() && !user.canMakeRequest()) {
      return res.status(403).json({
        success: false,
        message: 'Upgrade your plan to continue',
      });
    }

    const parts = [{ text: JobMatcherPrompt(mode, skills, experience) }];

    if (mode === 'resume') {
      parts.push({
        inlineData: {
          mimeType: 'application/pdf',
          data: pdfBase64.replace(/^data:application\/pdf;base64,/, ''),
        },
      });
    }

    let response;

    try {
      response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ role: 'user', parts }],
      });
    } catch (error) {
      response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: [{ role: 'user', parts }],
      });
    }

    const rawText = response.text?.replace(/```(?:json)?/g, '')?.trim();

    if (!rawText) {
      return res.status(500).json({
        success: false,
        message: 'AI returned empty response',
      });
    }

    let jsonResponse;
    try {
      jsonResponse = JSON.parse(rawText);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'AI returned invalid JSON',
        rawResponse: response.text,
      });
    }

    if (!user.hasProAccess()) {
      user.freeRequestsUsed += 1;
      await user.save();
    }

    res.json(jsonResponse);
  } catch (error) {
    console.error('Error in JobMatcher:', error.message);
    console.error(error.stack);
    res.status(500).json({
      success: false,
      message: 'Internal server Error',
    });
  }
};

export const InterviewPrep = async (req, res) => {
  try {
    const { mode, round, skills, experience, pdfBase64 } = req.body;

    if (!mode || !round) {
      return res.status(400).json({
        success: false,
        message: 'Mode and round are required',
      });
    }

    if (mode === 'manual' && (!skills?.length || !experience?.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Skills and experience are required',
      });
    }

    if (mode === 'resume' && !pdfBase64) {
      return res.status(400).json({
        success: false,
        message: 'PDF is required',
      });
    }

    const user = await userModel.findById(req.user?.id);

    if (!user) {
      return res.json({
        success: false,
        message: 'User not found',
      });
    }

    if (!user.hasProAccess() && !user.canMakeRequest()) {
      return res.status(403).json({
        success: false,
        message: 'Upgrade your plan to continue',
      });
    }

    const parts = [
      { text: generateInterviewPrompt(round, mode, skills, experience) },
    ];

    if (mode === 'resume') {
      parts.push({
        inlineData: {
          mimeType: 'application/pdf',
          data: pdfBase64.replace(/^data:application\/pdf;base64,/, ''),
        },
      });
    }

    let response;

    try {
      response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ role: 'user', parts }],
      });
    } catch (error) {
      response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: [{ role: 'user', parts }],
      });
    }

    const rawText = response.text?.replace(/```(?:json)?/g, '')?.trim();

    if (!rawText) {
      return res.status(500).json({
        success: false,
        message: 'AI returned empty response',
      });
    }

    let jsonResponse;
    try {
      jsonResponse = JSON.parse(rawText);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'AI returned invalid JSON',
        rawResponse: response.text,
      });
    }

    if (!user.hasProAccess()) {
      user.freeRequestsUsed += 1;
      await user.save();
    }

    res.json(jsonResponse);
  } catch (error) {
    console.error('Error in InterviewPrep:', error.message);
    console.error(error.stack);
    res.status(500).json({
      success: false,
      message: 'Internal server Error',
    });
  }
};

export const buildResume = async (req, res) => {
  try {
    const { mode, formData, pdfBase64 } = req.body;

    if (!mode) {
      return res.status(400).json({
        success: false,
        message: 'Mode is required',
      });
    }

    if (mode === 'manual' && !formData) {
      return res.status(400).json({
        success: false,
        message: 'form data is required',
      });
    }

    if (mode === 'improve' && !pdfBase64) {
      return res.status(400).json({
        success: false,
        message: 'PDF is required',
      });
    }

    const user = await userModel.findById(req.user?.id);

    if (!user) {
      return res.json({
        success: false,
        message: 'User not found',
      });
    }

    if (!user.hasProAccess() && !user.canMakeRequest()) {
      return res.status(403).json({
        success: false,
        message: 'Upgrade your plan to continue',
      });
    }

    const parts = [{ text: buildResumePrompt(mode, formData) }];

    if (mode === 'improve') {
      parts.push({
        inlineData: {
          mimeType: 'application/pdf',
          data: pdfBase64.replace(/^data:application\/pdf;base64,/, ''),
        },
      });
    }

    let response;

    try {
      response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ role: 'user', parts }],
      });
    } catch (error) {
      response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: [{ role: 'user', parts }],
      });
    }

    const rawText = response.text?.replace(/```(?:json)?/g, '')?.trim();

    if (!rawText) {
      return res.status(500).json({
        success: false,
        message: 'AI returned empty response',
      });
    }

    let jsonResponse;
    try {
      jsonResponse = JSON.parse(rawText);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'AI returned invalid JSON',
        rawResponse: response.text,
      });
    }

    if (!user.hasProAccess()) {
      user.freeRequestsUsed += 1;
      await user.save();
    }

    res.json(jsonResponse);
  } catch (error) {
    console.error('Error in buildResume:', error.message);
    console.error(error.stack);
    res.status(500).json({
      success: false,
      message: 'Internal server Error',
    });
  }
};
