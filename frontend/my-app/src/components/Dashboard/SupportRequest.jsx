import React, { useState } from 'react';
import Button from '../Common/Button';

const SupportRequest = () => {
  const [inquiry, setInquiry] = useState('');

  const handleSubmit = () => {
    // Submit support request
    console.log('Support request submitted:', inquiry);
    alert('Support request submitted! We will get back to you soon.');
    setInquiry('');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Support Request</h2>
        <p className="text-gray-600">
          Submit a support request and our team will help you as soon as possible.
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          HOW CAN WE HELP?
        </h3>

        <textarea
          value={inquiry}
          onChange={(e) => setInquiry(e.target.value)}
          placeholder="Enter you inquiry in detail"
          className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-800"
        />

        <div className="flex justify-end mt-6">
          <Button onClick={handleSubmit} disabled={!inquiry.trim()}>
            Submit →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SupportRequest;