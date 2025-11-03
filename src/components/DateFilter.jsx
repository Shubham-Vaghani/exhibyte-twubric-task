import React from "react";
import { DatePicker, Button, Space } from "antd";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const DateFilter = ({ dateRange, onDateRangeChange, onClear }) => {
  const fromDate = dateRange.from ? dayjs(dateRange.from) : null;
  const toDate = dateRange.to ? dayjs(dateRange.to) : null;

  const handleRangeChange = (dates) => {
    if (dates) {
      const [from, to] = dates;
      onDateRangeChange(
        from ? from.format("YYYY-MM-DD") : "",
        to ? to.format("YYYY-MM-DD") : ""
      );
    } else {
      onDateRangeChange("", "");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="text-sm font-medium text-gray-700">
        Filter by join date:
      </span>

      <Space direction="horizontal" size="middle">
        <RangePicker
          value={fromDate && toDate ? [fromDate, toDate] : null}
          onChange={handleRangeChange}
          format="YYYY-MM-DD"
          placeholder={["From Date", "To Date"]}
          allowClear={false}
          size="middle"
        />

        {(dateRange.from || dateRange.to) && (
          <Button type="link" onClick={onClear} size="small">
            Clear
          </Button>
        )}
      </Space>
    </div>
  );
};

export default DateFilter;
