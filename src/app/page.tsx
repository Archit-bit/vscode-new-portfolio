"use client";
import { useState } from "react";
import Sidebar from "@/app/components/Sidebar";
import Tabs from "@/app/components/Tabs";
import Editor from "@/app/components/Editor";
import Terminal from "@/app/components/Terminal";
import Chatbot from "@/app/components/Chatbot";
import StatusBar from "@/app/components/StatusBar";

export default function Home() {
  const [activeFile, setActiveFile] = useState("About.md");
  const [theme, setTheme] = useState("dark");

  return (
    <div className="flex flex-col h-screen w-screen">
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Tabs activeFile={activeFile} setActiveFile={setActiveFile} />
          <Editor activeFile={activeFile} />
          <Terminal />
          <StatusBar activeFile={activeFile} />
        </div>
        <Chatbot />
      </div>
    </div>
  );
}
