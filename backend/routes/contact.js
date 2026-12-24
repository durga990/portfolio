import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Message from '../models/Message.js';

const router = Router();

async function sendMail({ name, email, message }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: process.env.MAIL_TO,
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });
  if (!res.ok) throw new Error(await res.text());
}

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });

router.post('/', limiter, async (req, res) => {
  try {
    const { name, email, message } = req.body ?? {};
    const saved = await Message.create({ name, email, message });

        sendMail(saved).catch((err) => console.error('Mail failed:', err.message));
    res.status(201).json({ success: true, msg: 'Message sent!' });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ success: false, msg: 'Please check your details and try again.' });
    }
    console.error(err);
    res.status(500).json({ success: false, msg: 'Server error' });
  }
});

export default router;