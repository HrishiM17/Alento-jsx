import React, { useState, useEffect } from 'react';
import { Calendar, Plus } from 'lucide-react';
import Button from '../Common/Button';

const WeeklyJournal = () => {
  const [currentEntry, setCurrentEntry] = useState('');
  const [journalEntries, setJournalEntries] = useState([
    {
      id: 1,
      date: 'Monday 2/10/25',
      content: 'Lorem ipsum dolor sit amet consectetur. Congue consectetur consectetur donec metus maecenas tristique. Cursus duis natoque fames eget urna morbi maecenas sit in. Mattis massa orci lacinia feugiat nunc. Ipsum rhoncus aliquam nec enim amet senectus porttitor. Cras sed dui volutpat venenatis in odio amet. Ut consectetur lacus volutpat viverra fringilla bibendum ultricies pharetra.',
      hashtags: '#diam molestie egestas quis augue #amet enim. In eros',
      time: '17:00'
    }
  ]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">My Weekly Journal</h2>
          <p className="text-gray-600">
            Your weekly log of insights and achievements, fueling smarter AI content creation.
          </p>
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <Calendar className="w-5 h-5" />
          <span>Monday 2/10/25</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side - Entry Editor */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            WHAT DO YOU WANT TO TALK ABOUT?
          </h3>

          <textarea
            value={currentEntry}
            onChange={(e) => setCurrentEntry(e.target.value)}
            placeholder="Lorem ipsum dolor sit amet consectetur. Congue consectetur consectetur donec metus maecenas tristique. Cursus duis natoque fames eget urna morbi maecenas sit in. Mattis massa orci lacinia feugiat nunc. Ipsum rhoncus aliquam nec enim amet senectus porttitor. Cras sed dui volutpat venenatis in odio amet. Ut consectetur lacus volutpat viverra fringilla bibendum ultricies pharetra."
            className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-800"
          />

          <div className="mt-4 mb-4">
            <input
              type="text"
              placeholder="#diam molestie egestas quis augue #amet enim. In eros"
              className="w-full text-blue-600 border-none focus:ring-0 text-sm"
            />
          </div>

          <div className="flex justify-between items-center pt-4">
            <button className="text-blue-600 hover:text-blue-700">
              Discard
            </button>
            <div className="flex gap-3">
              <Button variant="outline">
                Edit & Create Post ✏️
              </Button>
              <Button>
                Save Journal →
              </Button>
            </div>
          </div>
        </div>

        {/* Right Side - Journal Entries */}
        <div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">MY JOURNAL</h3>

            <div className="space-y-6">
              {journalEntries.map(entry => (
                <div key={entry.id} className="pb-6 border-b border-gray-200 last:border-0">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-4 h-4 text-gray-600" />
                    <span className="font-medium text-gray-900">{entry.date}</span>
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                    {entry.content}
                  </p>
                  
                  <p className="text-blue-600 text-sm mb-2">
                    {entry.hashtags}
                  </p>
                  
                  <p className="text-gray-500 text-xs">{entry.time}</p>
                </div>
              ))}

              {/* Previous Entry */}
              <div className="pb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span className="font-medium text-gray-900">Previous Entry</span>
                </div>
                
                <p className="text-gray-700 text-sm leading-relaxed">
                  Great design isn't just about aesthetics—it's about making technology feel human.
                  As a UI/UX designer, I focus on turning complexity into clarity, and interactions into 
                  experiences people truly enjoy. Every pixel has a purpose. Every flow tells a story. 
                  And every design is an opportunity to solve...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyJournal;