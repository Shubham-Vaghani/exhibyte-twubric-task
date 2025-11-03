import React from "react";

const FollowerCard = ({ follower, onRemove, isSelected, onSelect }) => {
  const { uid, username, image, fullname, join_date, twubric } = follower;

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const cardClasses = `bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-200 cursor-pointer ${
    isSelected ? "ring-2 ring-red-500 ring-offset-2" : ""
  }`;

  const defaultAvatar =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzIiIGZpbGw9IiNlNWU3ZWIiLz4KPHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4PSIxNiIgeT0iMTYiPgo8cGF0aCBkPSJNMTYgMTZDMTguMjA5MSAxNiAyMCAxNC4yMDkxIDIwIDEyQzIwIDkuNzkwODYgMTguMjA5MSA4IDE2IDhDMTMuNzkwOSA4IDEyIDkuNzkwODYgMTIgMTJDMTIgMTQuMjA5MSAxMy43OTA5IDE2IDE2IDE2WiIgZmlsbD0iIzljYTNhZiIvPgo8cGF0aCBkPSJNMTYgMThDMTIuNjg2MyAxOCAxMCAyMC42ODYzIDEwIDI0SDE0SDE4SDIyQzIyIDIwLjY4NjMgMTkuMzEzNyAxOCAxNiAxOFoiIGZpbGw9IiM5Y2EzYWYiLz4KPC9zdmc+Cjwvc3ZnPgo=";

  return (
    <div className={cardClasses} onClick={onSelect}>
      <div className="flex flex-col items-center text-center">
        <img
          src={image}
          alt={`${fullname}'s avatar`}
          className="w-16 h-16 rounded-full mb-4 object-cover"
          onError={(e) => (e.target.src = defaultAvatar)}
        />

        <h3 className="text-lg font-semibold text-gray-900 mb-1">{fullname}</h3>
        <p className="text-sm text-gray-500 mb-2">@{username}</p>
        <p className="text-xs text-gray-400 mb-4">
          Joined {formatDate(join_date)}
        </p>

        <div className="w-full mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Total Twubric
            </span>
            <span className="text-lg font-bold text-blue-600">
              {twubric.total}
            </span>
          </div>

          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Friends:</span>
              <span className="font-medium">{twubric.friends}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Influence:</span>
              <span className="font-medium">{twubric.influence}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Chirpiness:</span>
              <span className="font-medium">{twubric.chirpiness}</span>
            </div>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(uid);
          }}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default FollowerCard;
