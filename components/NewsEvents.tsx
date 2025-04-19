import React from "react";

const NewsEvents: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">News and Events</h1>
      
      {/* Sample News Section */}
      <div className="mb-6 p-4 border rounded shadow-md">
        <h2 className="text-xl font-semibold">Latest News</h2>
        <p className="text-gray-600 mt-2">
          Placeholder news content. This section can be updated dynamically.
        </p>
      </div>

      {/* Sample Events Section */}
      <div className="mb-6 p-4 border rounded shadow-md">
        <h2 className="text-xl font-semibold">Upcoming Events</h2>
        <ul className="list-disc pl-5 text-gray-600 mt-2">
          <li>Event 1 - Date & Details</li>
          <li>Event 2 - Date & Details</li>
        </ul>
      </div>

      {/* Calendar Widget */}
      <div className="flex justify-center">
        <iframe
          src="https://www.hamropatro.com/widgets/calender-medium.php"
          frameBorder="0"
          scrolling="no"
          marginWidth={0}
          marginHeight={0}
          style={{ border: "none", overflow: "hidden", width: "295px", height: "385px" }}
          allowTransparency={true}
        ></iframe>
      </div>
    </div>
  );
};

export default NewsEvents;
