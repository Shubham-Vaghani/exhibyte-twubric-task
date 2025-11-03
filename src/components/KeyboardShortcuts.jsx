import React, { useState } from "react";
import { Button, Modal } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

const KeyboardShortcuts = () => {
  const [isVisible, setIsVisible] = useState(false);

  const shortcuts = [
    {
      key: "1-4",
      description: "Sort by Total Twubric/Friends/Influence/Chirpiness",
    },
    { key: "Arrow Keys", description: "Navigate between followers" },
    { key: "Enter/Space", description: "Remove selected follower" },
    { key: "C", description: "Clear all filters" },
    { key: "Escape", description: "Deselect current follower" },
    { key: "?", description: "Show/hide this help dialog" },
  ];

  return (
    <>
      <Button
        type="text"
        icon={<QuestionCircleOutlined />}
        onClick={() => setIsVisible(true)}
        className="text-gray-500 hover:text-gray-700"
        title="Keyboard Shortcuts (Press ?)"
      >
        Shortcuts
      </Button>

      <Modal
        title="Keyboard Shortcuts"
        open={isVisible}
        onCancel={() => setIsVisible(false)}
        footer={null}
        width={500}
      >
        <div className="space-y-3">
          {shortcuts.map((shortcut, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
            >
              <kbd className="px-2 py-1 text-sm font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded">
                {shortcut.key}
              </kbd>
              <span className="text-gray-700 ml-4 flex-1">
                {shortcut.description}
              </span>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
};

export default KeyboardShortcuts;
