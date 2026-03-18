"use client";

import React, { useRef, useState, useCallback } from "react";
import { Workbook, WorkbookInstance } from "@fortune-sheet/react";
import { Sheet } from "@fortune-sheet/core";
import "@fortune-sheet/react/dist/index.css";
import {
  FortuneExcelHelper,
  importToolBarItem,
  exportToolBarItem,
} from "@corbe30/fortune-excel";

const defaultSheetData: Sheet[] = [
  {
    name: "Sheet1",
    celldata: [
      { r: 0, c: 0, v: { v: "Name", m: "Name", ct: { fa: "General", t: "g" } } },
      { r: 0, c: 1, v: { v: "Age", m: "Age", ct: { fa: "General", t: "g" } } },
      { r: 0, c: 2, v: { v: "City", m: "City", ct: { fa: "General", t: "g" } } },
      { r: 1, c: 0, v: { v: "Alice", m: "Alice", ct: { fa: "General", t: "g" } } },
      { r: 1, c: 1, v: { v: 30, m: "30", ct: { fa: "General", t: "n" } } },
      { r: 1, c: 2, v: { v: "New York", m: "New York", ct: { fa: "General", t: "g" } } },
      { r: 2, c: 0, v: { v: "Bob", m: "Bob", ct: { fa: "General", t: "g" } } },
      { r: 2, c: 1, v: { v: 25, m: "25", ct: { fa: "General", t: "n" } } },
      { r: 2, c: 2, v: { v: "London", m: "London", ct: { fa: "General", t: "g" } } },
    ],
  },
];

export default function SpreadsheetEditor() {
  const [sheets, setSheets] = useState(defaultSheetData);
  const [key, setKey] = useState(0);
  const sheetRef = useRef<WorkbookInstance>(null);

  const handleSetSheets = useCallback((newSheets: Sheet[]) => {
    setSheets(newSheets);
  }, []);

  const handleSetKey = useCallback((newKey: number) => {
    setKey(newKey);
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <FortuneExcelHelper
        setKey={handleSetKey}
        setSheets={handleSetSheets}
        sheetRef={sheetRef}
      />
      <Workbook
        key={key}
        ref={sheetRef}
        data={sheets}
        onChange={handleSetSheets}
        customToolbarItems={[importToolBarItem(), exportToolBarItem()]}
      />
    </div>
  );
}
