'use client';

import { useState } from 'react';

export default function Home() {
  const [view, setView] = useState<'2d' | '3d'>('2d');
  const scale = 15; // pixels per foot

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      <div style={{
        background: 'white',
        borderRadius: '15px',
        padding: '30px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '1200px',
        width: '100%',
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          marginBottom: '10px',
          color: '#2d3748',
          textAlign: 'center',
        }}>
          Ground Floor Building Design
        </h1>

        <div style={{
          textAlign: 'center',
          marginBottom: '20px',
          fontSize: '14px',
          color: '#718096',
        }}>
          <p style={{ margin: '5px 0' }}>Hall: 24ft × 12ft | Rooms: 12ft × 11ft each | Height: 11.6ft</p>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          marginBottom: '30px',
        }}>
          <button
            onClick={() => setView('2d')}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: '600',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              background: view === '2d' ? '#667eea' : '#e2e8f0',
              color: view === '2d' ? 'white' : '#4a5568',
              transition: 'all 0.3s',
            }}
          >
            2D Floor Plan
          </button>
          <button
            onClick={() => setView('3d')}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: '600',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              background: view === '3d' ? '#667eea' : '#e2e8f0',
              color: view === '3d' ? 'white' : '#4a5568',
              transition: 'all 0.3s',
            }}
          >
            3D View
          </button>
        </div>

        {view === '2d' ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            background: '#f7fafc',
            borderRadius: '10px',
            overflow: 'auto',
          }}>
            <svg width="800" height="600" style={{ border: '2px solid #cbd5e0', borderRadius: '5px', background: 'white' }}>
              {/* Grid background */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="800" height="600" fill="url(#grid)" />

              {/* Main Building Outline - Total width: 24ft hall + walls */}
              {/* Left Rooms Column: 12ft wide */}
              {/* Hall: 24ft wide */}
              {/* Right Rooms Column: 12ft wide */}
              {/* Total: 12 + 24 + 12 = 48ft width */}
              {/* Height: 11 + 11 = 22ft (two rooms stacked) */}

              <g transform="translate(100, 100)">
                {/* Outer walls */}
                <rect x="0" y="0" width={48 * scale} height={22 * scale}
                      fill="none" stroke="#2d3748" strokeWidth="6" />

                {/* Hall - Center (24ft x 12ft) spanning full height on left side */}
                <rect x="0" y="0" width={24 * scale} height={12 * scale}
                      fill="#e6f3ff" stroke="#2d3748" strokeWidth="3" />
                <text x={12 * scale} y={6 * scale}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="18" fontWeight="bold" fill="#2d3748">
                  HALL
                </text>
                <text x={12 * scale} y={6 * scale + 25}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="14" fill="#4a5568">
                  24ft × 12ft
                </text>

                {/* Staircase in corner of hall */}
                <g transform="translate(10, 10)">
                  <rect x="0" y="0" width="60" height="80" fill="#ffd700" stroke="#2d3748" strokeWidth="2" />
                  {/* Stair steps */}
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <line key={i} x1="0" y1={i * 13 + 13} x2="60" y2={i * 13 + 13}
                          stroke="#2d3748" strokeWidth="1.5" />
                  ))}
                  <text x="30" y="45" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#2d3748">
                    STAIR
                  </text>
                </g>

                {/* Top Left Room (12ft x 11ft) */}
                <rect x={24 * scale} y="0" width={12 * scale} height={11 * scale}
                      fill="#ffe6f0" stroke="#2d3748" strokeWidth="3" />
                <text x={(24 + 6) * scale} y={5.5 * scale}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="16" fontWeight="bold" fill="#2d3748">
                  ROOM 1
                </text>
                <text x={(24 + 6) * scale} y={5.5 * scale + 22}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="12" fill="#4a5568">
                  12ft × 11ft
                </text>

                {/* Bottom Left Room (12ft x 11ft) */}
                <rect x={24 * scale} y={11 * scale} width={12 * scale} height={11 * scale}
                      fill="#ffe6f0" stroke="#2d3748" strokeWidth="3" />
                <text x={(24 + 6) * scale} y={(11 + 5.5) * scale}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="16" fontWeight="bold" fill="#2d3748">
                  ROOM 2
                </text>
                <text x={(24 + 6) * scale} y={(11 + 5.5) * scale + 22}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="12" fill="#4a5568">
                  12ft × 11ft
                </text>

                {/* Top Right Room (12ft x 11ft) */}
                <rect x={36 * scale} y="0" width={12 * scale} height={11 * scale}
                      fill="#e6ffe6" stroke="#2d3748" strokeWidth="3" />
                <text x={(36 + 6) * scale} y={5.5 * scale}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="16" fontWeight="bold" fill="#2d3748">
                  ROOM 3
                </text>
                <text x={(36 + 6) * scale} y={5.5 * scale + 22}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="12" fill="#4a5568">
                  12ft × 11ft
                </text>

                {/* Bottom Right Room (12ft x 11ft) */}
                <rect x={36 * scale} y={11 * scale} width={12 * scale} height={11 * scale}
                      fill="#e6ffe6" stroke="#2d3748" strokeWidth="3" />
                <text x={(36 + 6) * scale} y={(11 + 5.5) * scale}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="16" fontWeight="bold" fill="#2d3748">
                  ROOM 4
                </text>
                <text x={(36 + 6) * scale} y={(11 + 5.5) * scale + 22}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="12" fill="#4a5568">
                  12ft × 11ft
                </text>

                {/* Doors */}
                {/* Door from hall to room 1 */}
                <line x1={24 * scale} y1={4 * scale} x2={24 * scale} y2={(4 + 3) * scale}
                      stroke="#ff6b6b" strokeWidth="4" />

                {/* Door from hall to room 2 */}
                <line x1={24 * scale} y1={(11 + 4) * scale} x2={24 * scale} y2={(11 + 4 + 3) * scale}
                      stroke="#ff6b6b" strokeWidth="4" />

                {/* Door from hall to room 3 */}
                <line x1={36 * scale} y1={4 * scale} x2={36 * scale} y2={(4 + 3) * scale}
                      stroke="#ff6b6b" strokeWidth="4" />

                {/* Door from hall to room 4 */}
                <line x1={36 * scale} y1={(11 + 4) * scale} x2={36 * scale} y2={(11 + 4 + 3) * scale}
                      stroke="#ff6b6b" strokeWidth="4" />

                {/* Main entrance */}
                <line x1={10 * scale} y1={0} x2={(10 + 4) * scale} y2={0}
                      stroke="#ff6b6b" strokeWidth="5" />

                {/* Dimensions */}
                {/* Width dimension - top */}
                <line x1="0" y1="-30" x2={48 * scale} y2="-30"
                      stroke="#667eea" strokeWidth="2" markerEnd="url(#arrowhead)" markerStart="url(#arrowhead2)" />
                <text x={24 * scale} y="-35" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#667eea">
                  48ft
                </text>

                {/* Height dimension - left */}
                <line x1="-30" y1="0" x2="-30" y2={22 * scale}
                      stroke="#667eea" strokeWidth="2" markerEnd="url(#arrowhead)" markerStart="url(#arrowhead2)" />
                <text x="-45" y={11 * scale} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#667eea" transform={`rotate(-90, -45, ${11 * scale})`}>
                  22ft
                </text>
              </g>

              {/* Arrow markers */}
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#667eea" />
                </marker>
                <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="1" refY="3" orient="auto">
                  <polygon points="10 0, 0 3, 10 6" fill="#667eea" />
                </marker>
              </defs>
            </svg>
          </div>
        ) : (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            background: '#f7fafc',
            borderRadius: '10px',
            minHeight: '500px',
          }}>
            <svg width="800" height="600" style={{ border: '2px solid #cbd5e0', borderRadius: '5px', background: 'linear-gradient(to bottom, #87ceeb 0%, #f0f0f0 100%)' }}>
              {/* 3D Isometric View */}
              <defs>
                <linearGradient id="wallGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#f0e68c', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#daa520', stopOpacity: 1 }} />
                </linearGradient>
                <linearGradient id="roofGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#8b4513', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#a0522d', stopOpacity: 1 }} />
                </linearGradient>
              </defs>

              {/* Ground */}
              <rect x="0" y="400" width="800" height="200" fill="#90EE90" />
              <ellipse cx="400" cy="550" rx="300" ry="30" fill="#228B22" opacity="0.3" />

              <g transform="translate(200, 200)">
                {/* Base/Floor */}
                <polygon points="0,100 200,50 400,100 200,150" fill="#654321" stroke="#2d3748" strokeWidth="2" />

                {/* Front wall */}
                <polygon points="0,100 0,-40 200,-90 200,50" fill="url(#wallGradient)" stroke="#2d3748" strokeWidth="2" />

                {/* Right wall */}
                <polygon points="200,50 200,-90 400,-40 400,100" fill="#d2b48c" stroke="#2d3748" strokeWidth="2" />

                {/* Windows on front wall */}
                <rect x="30" y="-20" width="40" height="50" fill="#87ceeb" stroke="#2d3748" strokeWidth="2" />
                <rect x="130" y="-45" width="40" height="50" fill="#87ceeb" stroke="#2d3748" strokeWidth="2" />

                {/* Door on front wall */}
                <rect x="80" y="20" width="35" height="70" fill="#8b4513" stroke="#2d3748" strokeWidth="2" />
                <circle cx="108" cy="60" r="3" fill="#ffd700" />

                {/* Windows on right wall */}
                <rect x="250" y="-20" width="40" height="50" fill="#87ceeb" stroke="#2d3748" strokeWidth="2" />
                <rect x="330" y="-5" width="40" height="50" fill="#87ceeb" stroke="#2d3748" strokeWidth="2" />

                {/* Roof */}
                <polygon points="0,-40 200,-100 400,-40 200,0" fill="url(#roofGradient)" stroke="#2d3748" strokeWidth="2" />

                {/* Roof ridge */}
                <line x1="200" y1="-100" x2="200" y2="0" stroke="#2d3748" strokeWidth="2" />

                {/* Building height indicator */}
                <line x1="-30" y1="100" x2="-30" y2="-40" stroke="#ff6b6b" strokeWidth="3" strokeDasharray="5,5" />
                <text x="-50" y="30" fontSize="16" fontWeight="bold" fill="#ff6b6b" transform="rotate(-90, -50, 30)">
                  11.6ft
                </text>
              </g>

              {/* Title */}
              <text x="400" y="30" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#2d3748">
                3D Building View
              </text>
            </svg>
          </div>
        )}

        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: '#edf2f7',
          borderRadius: '10px',
          border: '2px solid #cbd5e0',
        }}>
          <h3 style={{ marginTop: 0, color: '#2d3748', fontSize: '20px' }}>Specifications:</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
            <div style={{ background: 'white', padding: '15px', borderRadius: '8px' }}>
              <strong style={{ color: '#667eea' }}>Hall:</strong> 24ft × 12ft (Center)
            </div>
            <div style={{ background: 'white', padding: '15px', borderRadius: '8px' }}>
              <strong style={{ color: '#667eea' }}>4 Rooms:</strong> 12ft × 11ft each
            </div>
            <div style={{ background: 'white', padding: '15px', borderRadius: '8px' }}>
              <strong style={{ color: '#667eea' }}>Height:</strong> 11.6ft
            </div>
            <div style={{ background: 'white', padding: '15px', borderRadius: '8px' }}>
              <strong style={{ color: '#667eea' }}>Total Area:</strong> ~1,056 sq ft
            </div>
            <div style={{ background: 'white', padding: '15px', borderRadius: '8px' }}>
              <strong style={{ color: '#667eea' }}>Staircase:</strong> Located in hall corner
            </div>
            <div style={{ background: 'white', padding: '15px', borderRadius: '8px' }}>
              <strong style={{ color: '#667eea' }}>Layout:</strong> Central hall with 2 rooms on each side
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
