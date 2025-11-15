import React from "react";
import "./Education.scss";
import EducationCard from "../../components/educationCard/EducationCard";
import { educationInfo } from "../../portfolio";
import "./../../_globalColor.scss";

export default function Education() {
  if (!educationInfo.display) return null;

  return (
    <section id="education" style={{
      padding: '80px 0',
      backgroundColor: '$lightBackground3',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, $lightBackground1 0%, $lightBackground3 100%)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        position: 'relative',
        zIndex: 2
      }}>
        <h1 style={{
          textAlign: 'center',
          fontSize: '2.5rem',
          marginBottom: '4rem',
          color: '$titleColor',
          position: 'relative',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          {educationInfo.title || "Education"}
          <div style={{
            width: '80px',
            height: '4px',
            background: '#3498db',
            margin: '1rem auto 0',
            borderRadius: '2px'
          }}></div>
        </h1>
        
        <div style={{
          position: 'relative',
          padding: '40px 0'
        }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute',
            top: '0',
            left: '50%',
            width: '3px',
            height: '100%',
            background: 'linear-gradient(to bottom, $buttonColor, $buttonHover, $buttonColor)',
            transform: 'translateX(-50%)',
            zIndex: 1,
            borderRadius: '3px',
            boxShadow: '0 0 10px rgba($buttonColor, 0.3)'
          }}></div>
          
          {/* Education cards */}
          <div style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {educationInfo.schools && educationInfo.schools.map((school, index) => (
              <EducationCard key={index} school={school} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
