import Header from "../components/Layout/Header";
import ResumeUpload from "../components/Upload/ResumeUpload";
import ChatBox from "../components/Chat/ChatBox";

export default function Home() {
  return (
    <>
      <Header />

      <div className="h-[calc(100vh-6rem)] grid grid-cols-3 gap-6">
        {/* Upload Panel */}
        <div className="bg-white/8 backdrop-blur-2xl border border-white/15 shadow-2xl rounded-2xl p-6">
          <ResumeUpload />
        </div>

        {/* Chat Panel */}
        <div className="col-span-2 bg-white/8 backdrop-blur-2xl border border-white/15 shadow-2xl rounded-2xl p-6 flex">
          <ChatBox />
        </div>
      </div>
    </>
  );
}
