import "./App.css";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>React First Project</h1>
        <p className="app-subtitle">
          나의 첫 번째 React 연습 페이지입니다. 🎉
        </p>
      </header>

      <main className="app-main">
        <section className="card">
          <h2>소개</h2>
          <p>
            이 페이지는 <strong>Create React App</strong>으로 만든 기본 프로젝트에
            JSX와 CSS를 조금 수정해서 만든 연습용 화면이다.
          </p>
        </section>

        <section className="card">
          <h2>오늘의 할 일</h2>
          <ul>
            <li>React 프로젝트 실행 확인</li>
            <li>GitHub 레포지토리에 코드 올리기</li>
            <li>Vercel에 배포해서 주소 만들기</li>
          </ul>
        </section>

        <section className="card">
          <h2>버튼 동작 테스트</h2>
          <p>아래 버튼을 눌러서 React 상태(state)를 확인해 보세요.</p>
          <button className="primary-btn" onClick={handleClick}>
            클릭 횟수: {count}
          </button>
        </section>
      </main>

      <footer className="app-footer">
        <span>© 2025 Kang Joy · React Practice</span>
      </footer>
    </div>
  );
}

export default App;
