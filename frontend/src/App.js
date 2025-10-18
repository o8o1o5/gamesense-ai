import React from "react";

function App() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-3xl font-bold underline">
        GameSense AI - 오늘의 추천 피드
      </h1>
      <div className="border p-2 mb-2 bg-blue-100">
        Game 1: RPG - 2만 원 (20% 할인) - RPG 좋아해서 추천!
      </div>
      <div className="border p-2 mb-2 bg-green-100">
        Game 2: Action - 1.5만 원 - 인기 할인!
      </div>
      <p className="text-gray-600">피드 로직 준비 중!</p>
    </div>
  );
}

export default App;
