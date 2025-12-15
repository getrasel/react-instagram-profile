import React, { createContext } from "react";

export const CreateToken = createContext();
const Token = ({ children }) => {
  const accesstoken =
    "IGAAZAkGoiZAVIRBZAFpWRUpnTUhtTUdrYmlPVEo4TFJ1OUZAGZA3V0NzRUTmZAYQ0ZAJQnhiTTF0LURBTmpKb1d3NzRXazAzeTJiRkkyUHI4WHZA0ejBGRUlvVEk1YUZAJOTZAPOXUwakIwS3BmTnNkd20zQW9iYzFzcUlZATW1ONGNHQUZA0NAZDZD";
  return (
    <CreateToken.Provider value={accesstoken}>{children}</CreateToken.Provider>
  );
};

export default Token;
