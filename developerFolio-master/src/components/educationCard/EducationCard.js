import React from "react";
import { Fade } from "react-reveal";
import "../../_globalColor.scss";

const EducationCard = ({ school, index }) => {
  const isEven = index % 2 === 0;
  
  // Card container style
  const cardStyle = {
    width: 'calc(50% - 40px)',
    marginBottom: '50px',
    position: 'relative',
    float: isEven ? 'left' : 'right',
    clear: 'both',
    padding: isEven ? '0 60px 0 0' : '0 0 0 60px',
    boxSizing: 'border-box',
    textAlign: isEven ? 'right' : 'left'
  };

  // Card content style
  const contentStyle = {
    background: 'rgba(40, 40, 60, 0.8)', // Darker semi-transparent background
    borderRadius: '10px',
    padding: '25px',
    boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    position: 'relative',
    color: '#FFFFFF',
    minHeight: '200px',
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    backdropFilter: 'blur(5px)',
    ':hover': {
      transform: 'translateY(-7px)',
      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)',
      borderColor: '$buttonHover',
      background: 'rgba(50, 50, 70, 0.9)'
    }
  };

  // Timeline dot style with animation
  const dotStyle = {
    position: 'absolute',
    top: '30px',
    [isEven ? 'right' : 'left']: '-32px',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #6e45e2, #88d3ce)',
    zIndex: 3,
    boxShadow: '0 0 0 4px rgba(40, 40, 60, 0.8), 0 0 0 6px #6e45e2',
    border: '2px solid rgba(255, 255, 255, 0.8)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'scale(1.1)',
      boxShadow: '0 0 0 4px rgba(40, 40, 60, 0.8), 0 0 0 6px #6e45e2, 0 0 15px rgba(110, 69, 226, 0.8)'
    }
  };

  // Connector line style
  const connectorStyle = {
    position: 'absolute',
    top: '42px',
    [isEven ? 'right' : 'left']: '-12px',
    width: '12px',
    height: '3px',
    background: 'linear-gradient(90deg, #6e45e2, #88d3ce)',
    zIndex: 2,
    transition: 'all 0.3s ease'
  };

  // Bullet points component
  const GetDescBullets = ({ descBullets }) => {
    if (!descBullets || descBullets.length === 0) return null;
    
    return (
      <ul style={{
        paddingLeft: '20px',
        margin: '15px 0 0 0',
        listStyle: 'none',
        textAlign: 'left'
      }}>
        {descBullets.map((item, i) => (
          <li key={i} style={{
            color: '#4a5568',
            marginBottom: '8px',
            lineHeight: '1.6',
            position: 'relative',
            paddingLeft: '25px',
            fontSize: '0.95rem'
          }}>
            <span style={{
              color: '#3498db',
              fontWeight: 'bold',
              position: 'absolute',
              left: '5px',
              fontSize: '1.2em',
              lineHeight: 1
            }}>•</span> {item}
          </li>
        ))}
      </ul>
    );
  };

  // Ensure school data exists and has required properties
  const schoolName = school?.schoolName || "School Name";
  const subHeader = school?.subHeader || "Degree/Field";
  const duration = school?.duration || "Year - Year";
  const desc = school?.desc || "";
  const descBullets = school?.descBullets || [];

  // No connector line between cards

  return (
    <div style={cardStyle}>
      <Fade bottom duration={800} distance="30px">
        <div style={contentStyle}>
          {/* Timeline dot */}
          <div style={dotStyle}></div>
          
          {/* Connector line */}
          <div style={connectorStyle}></div>
          
          {/* School name */}
          <h3 style={{
            margin: '0 0 10px 0',
            color: '#FFFFFF', // White color for school/college name
            fontSize: '1.6rem',
            fontWeight: 800,
            lineHeight: '1.3',
            textAlign: isEven ? 'right' : 'left',
            fontFamily: 'var(--titleFont), sans-serif',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            letterSpacing: '0.5px'
          }}>
            {schoolName}
          </h3>
          
          {/* Subheader (degree/field) */}
          <div style={{
            color: '#F0F0F0', // Light gray for better visibility on dark backgrounds
            fontSize: '1.2rem',
            margin: '12px 0',
            fontWeight: 600,
            textAlign: isEven ? 'right' : 'left',
            fontFamily: 'var(--primaryFont), sans-serif',
            lineHeight: '1.5',
            textShadow: '0 1px 2px rgba(0,0,0,0.5)'
          }}>
            {subHeader}
          </div>
          
          {/* Duration */}
          <div style={{
            color: '#FFFFFF',
            fontSize: '1rem',
            fontWeight: 600,
            margin: '10px 0 20px 0',
            textShadow: '0 1px 2px rgba(0,0,0,0.5)',
            textAlign: isEven ? 'right' : 'left',
            fontFamily: 'var(--primaryFont)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: isEven ? 'flex-end' : 'flex-start',
            gap: '8px'
          }}>
            {duration}
          </div>
          
          {/* Description/Grade */}
          {desc && (
            <div style={{
              color: '$textColor',
              background: 'linear-gradient(135deg, rgba($buttonColor, 0.1), rgba($buttonHover, 0.1))',
              fontWeight: 600,
              margin: '15px 0 10px 0',
              padding: '10px 18px',
              borderRadius: '8px',
              display: 'inline-block',
              border: `1px solid ${'$buttonHover'}`,
              textAlign: isEven ? 'right' : 'left',
              float: isEven ? 'right' : 'left',
              clear: 'both',
              fontSize: '1rem',
              fontFamily: 'var(--primaryFont)',
              transition: 'all 0.3s ease',
              ':hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 5px 15px rgba($buttonHover, 0.2)'
              }
            }}>
              {desc}
            </div>
          )}
          
          {/* Bullet points */}
          {descBullets.length > 0 && (
            <div style={{ 
              clear: 'both', 
              paddingTop: desc ? '15px' : '0',
              textAlign: 'left'
            }}>
              <GetDescBullets descBullets={descBullets} />
            </div>
          )}
        </div>
      </Fade>
    </div>
  );
};

export default EducationCard;
