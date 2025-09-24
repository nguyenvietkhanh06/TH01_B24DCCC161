import { useState } from "react";

function Question({ q, onAnswer }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <p style={{ fontWeight: "bold" }}>{q.text}</p>
      {q.options.map((opt, i) => (
        <button
          key={i}
          onClick={() => onAnswer(i)}
          style={{
            display: "block",        
            marginBottom: "8px",     
            padding: "8px 12px",
            width: "300px",         
            textAlign: "left",       
            border: "1px solid #ccc",
            borderRadius: "4px",
            backgroundColor: "white",
            cursor: "pointer"
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function Quiz() {
  const questions = [
    {
      text: "JavaScript là ngôn ngữ gì?",
      options: ["Ngôn ngữ lập trình", "Cơ sở dữ liệu", "Phần cứng", "Hệ điều hành"],
      correct: 0,
    },
    {
      text: "React component thường được viết dưới dạng gì?",
      options: ["Class hoặc Function", "SQL Query", "XML File", "JSON"],
      correct: 0,
    },
    {
      text: "Hook useState trong React dùng để?",
      options: [
        "Quản lý và cập nhật state",
        "Tạo API",
        "Viết CSS",
        "Tạo database"
      ],
      correct: 0,
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (index) => {
    if (index === questions[current].correct) {
      setScore(score + 1);
    }
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <div style={{ maxWidth: 400, marginLeft: 5, fontFamily: "sans-serif" }}>
      {!finished ? (
        <Question q={questions[current]} onAnswer={handleAnswer} />
      ) : (
        <p style={{ fontSize: 18, fontWeight: "bold" }}>
          🎉 Bạn trả lời đúng {score}/{questions.length} câu!
        </p>
      )}
    </div>
  );
}

export default Quiz;
