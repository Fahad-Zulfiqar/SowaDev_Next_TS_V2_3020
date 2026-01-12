import React, { useState, useEffect } from "react"

interface DateTimePickerProps {
  isDisabled?: boolean
  timeEnabled?: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  value?: string
}

const DateTimePicker: React.FC<DateTimePickerProps> = ({
  isDisabled = false,
  timeEnabled = false,
  onChange,
  value = "",
}) => {
  return (
    <div className="flex space-x-4">
      {timeEnabled ? (
        <input
          type="datetime-local"
          value={value}
          onChange={onChange}
          className="mb-3 w-80 rounded-lg border p-2 hover:border-gray-400 focus:border-blue-200 focus:outline-none"
          disabled={isDisabled}
        />
      ) : (
        <input
          type="date"
          value={value?.slice(0, 10)} // Display only date
          onChange={onChange}
          className="mb-3 w-80 rounded-lg border p-2 focus:border-blue-200 focus:outline-none"
          disabled={isDisabled}
        />
      )}
    </div>
  )
}

export default DateTimePicker

// ****************Method to call*******************
// const [selectedDateTime, setSelectedDateTime] = useState(
//   new Date().toISOString().slice(0, 16) // Initial value: current date and time
// );

// const handleDateTimeChange = (e) => {
//   setSelectedDateTime(e.target.value);

// };
// useEffect(() => {
//   if (timeEnabled) {
//     const currentDateTime = new Date().toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
//     setSelectedDateTime(currentDateTime);
//   }
// }, [timeEnabled]);

//  *****Custom Date Time Picker*****
//        <DatePicker isDisabled={true}/>  date only disabled field
//        <DatePicker timeEnabled={true} /> for date and time both
//        <DatePicker/>       for date only
//        <DatePicker isDisabled={true} timeEnabled={true} value={} onChange={} /> date & time disabled field
