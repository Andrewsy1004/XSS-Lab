import { addMessage, clearMessages } from "../models/messagesModel.mjs";

export function postMessageVulnerable(req, res) {
  const msg = req.body.msg || '';
  addMessage(msg); 
  res.redirect('/vulnerable');
}

export function postMessageSecure(req, res) {
  const msg = req.body.msg || '';
  addMessage(msg); 
  res.redirect('/seguro');
}

export function clearAll(req, res) {
  clearMessages();
  res.redirect('/seguro');
}
