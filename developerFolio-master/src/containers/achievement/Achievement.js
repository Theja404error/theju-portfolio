import React, {useContext} from "react";
import "./Achievement.scss";
import {achievementSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Achievement() {
  const {isDark} = useContext(StyleContext);
  if (!achievementSection.display) {
    return null;
  }
  
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="achievements">
        <div className="achievement-main-div">
          <div className="achievement-header">
            <h1 className={isDark ? "dark-mode heading achievement-heading" : "heading achievement-heading"}>
              {achievementSection.title}
            </h1>
            <p className={isDark ? "dark-mode subTitle achievement-subtitle" : "subTitle achievement-subtitle"}>
              {achievementSection.subtitle}
            </p>
          </div>
          
          <div className="achievement-list" style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '0 20px'
          }}>
            {achievementSection.achievementsList && achievementSection.achievementsList.map((item, i) => (
              <div 
                key={i} 
                className="achievement-item"
                style={{
                  backgroundColor: isDark ? '#171c28' : '#f5f5f5',
                  padding: '15px 20px',
                  marginBottom: '10px',
                  borderRadius: '8px',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                  color: isDark ? '#f5f5f5' : '#333',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <span style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  backgroundColor: isDark ? '#6e45e2' : '#6e45e2',
                  borderRadius: '50%',
                  marginRight: '15px',
                  flexShrink: 0
                }} />
                <span style={{ fontSize: '16px' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Fade>
  );
}
