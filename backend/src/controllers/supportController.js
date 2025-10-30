const SupportRequest = require('../models/SupportRequest');

exports.createSupportRequest = async (req, res) => {
  try {
    const { subject, message } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const supportRequest = await SupportRequest.create({
      userId: req.user._id,
      subject: subject || 'General Inquiry',
      message,
      status: 'open'
    });

    res.status(201).json({
      message: 'Support request submitted successfully',
      supportRequest
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating support request' });
  }
};

exports.getUserSupportRequests = async (req, res) => {
  try {
    const requests = await SupportRequest.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching support requests' });
  }
};

exports.getSupportRequest = async (req, res) => {
  try {
    const request = await SupportRequest.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!request) {
      return res.status(404).json({ message: 'Support request not found' });
    }

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching support request' });
  }
};