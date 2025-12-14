import React, { useEffect } from "react";
import "./TimelineLayout.css";

const TimelineLayout = () => {

    useEffect(() => {
        // --- 스크롤 애니메이션 (Intersection Observer 방식) ---
        const events = document.querySelectorAll(".event");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = "translateY(0)";
                    }
                });
            },
            { threshold: 0.15 }
        );

        events.forEach((event) => observer.observe(event));

        // --- 사이드바 decade click ---
        const decadeItems = document.querySelectorAll(".decade-item");

        decadeItems.forEach(item => {
            item.addEventListener("click", () => {
                decadeItems.forEach(i => i.classList.remove("active"));
                item.classList.add("active");

                const timelineHeader = document.querySelector(".current-year");
                timelineHeader.textContent = item.textContent + " 추억";
            });
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="desktop-container">

            {/* Header */}
            <div className="header">
                <div className="title-group">
                    <div className="title">동막골 소년의 고백</div>
                    <div className="subtitle">추억의 자서전 연대기</div>
                </div>
                <div className="controls">
                    <button className="btn">인쇄하기</button>
                    <button className="btn">PDF 저장</button>
                </div>
            </div>

            <div className="main-content">
                {/* Sidebar */}
                <div className="sidebar">
                    <ul className="decade-list">
                        <li className="decade-item active">1960년대</li>
                        <li className="decade-item">1970년대</li>
                        <li className="decade-item">1980년대</li>
                        <li className="decade-item">1990년대</li>
                        <li className="decade-item">2000년대 이후</li>
                        <li className="decade-item">특별한 추억들</li>
                        <li className="decade-item">주요 인물들</li>
                        <li className="decade-item">장소별 추억</li>
                    </ul>
                </div>

                {/* Timeline Container */}
                <div className="timeline-container">

                    {/* Header row */}
                    <div className="timeline-header">
                        <div className="current-year">1960년대 추억</div>
                        <div className="search-box">
                            <input type="text" placeholder="추억 검색 (예: 우물, 등목, 연못)" />
                            <button className="search-btn">⌕</button>
                        </div>
                    </div>

                    <div className="timeline">

                        {/* Event 1 */}
                        <div className="event event-left">
                            <div className="year">1960년대 초반</div>
                            <div className="content">
                                <span className="keyword">동막골</span>에서의 어린 시절.  
                                무서운 개들도 있었지만, 귀여운 <span className="keyword">꼬마개</span>도  
                                종종 볼 수 있었습니다. 동네는 작고 아담했지만 사람들은 모두 친절했습니다.  
                                가난했지만 정이 넘치는 마을이었습니다.
                            </div>
                            <div className="image-placeholder">동네 풍경 이미지</div>
                        </div>

                        {/* Event 2 */}
                        <div className="event event-right">
                            <div className="year">1965년</div>
                            <div className="content">
                                <span className="keyword">제호네 집</span>은 <span className="keyword">동막골</span>  
                                맨 중심에 자리 잡고 있었습니다. 마을 중심에 <span className="keyword">작은 연못</span>이  
                                있었고, 그 주변에는 아이들이 뛰놀 수 있는 넓은 공터가 있었습니다.
                            </div>
                            <div className="image-placeholder">제호네 집과 연못 이미지</div>
                        </div>

                        {/* Event 3 */}
                        <div className="event event-left">
                            <div className="year">1968년 여름</div>
                            <div className="content">
                                제호네 집 옆에는 마을 <span className="keyword">공동우물</span>이 있었습니다.  
                                여름에는 이 우물이 우리에게 더위를 식혀주는 중요한 장소였습니다.
                            </div>
                            <div className="image-placeholder">공동우물 이미지</div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="footer">
                동막골 소년의 고백 | 추억이 담긴 자서전
            </div>
        </div>
    );
};

export default TimelineLayout;
