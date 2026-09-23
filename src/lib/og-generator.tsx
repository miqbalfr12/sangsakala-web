import { ImageResponse } from 'next/og';
import fs from 'fs';
import path from 'path';

export interface WebOgConfig {
  kicker?: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  chips?: { icon: string; label: string }[];
  accentColor?: string;
}

export async function generateWebOg(config: WebOgConfig) {
  const oswaldBold = await fs.promises.readFile(
    path.join(process.cwd(), 'public/fonts/Oswald-Bold.ttf')
  );
  const shareTechMono = await fs.promises.readFile(
    path.join(process.cwd(), 'public/fonts/ShareTechMono.ttf')
  );

  const logoBuffer = await fs.promises.readFile(
    path.join(process.cwd(), 'public/logo-sangsakala.png')
  );
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  const accentColor = config.accentColor || '#FF4655';
  const kicker = config.kicker || 'SANGSAKALA.COM // HORSEBOW COMPETITION SYSTEM';
  const chips = config.chips || [
    { icon: '🎯', label: 'REGISTRASI KOLEKTIF' },
    { icon: '⚡', label: 'REAL-TIME LIVE SCORE' },
    { icon: '🏆', label: 'OTOMASI BRACKET' },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#080B10',
          backgroundImage:
            'radial-gradient(circle at 85% 50%, rgba(255, 70, 85, 0.16) 0%, rgba(8, 11, 16, 0) 65%), linear-gradient(135deg, #0B0E14 0%, #080B10 100%)',
          color: '#ECE8E1',
          padding: '48px 56px',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'Share Tech Mono, monospace',
        }}
      >
        {/* Subtle Tactical Coordinate Grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            backgroundImage:
              'linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            pointerEvents: 'none',
          }}
        />

        {/* Tactical Crosshairs (+) at 4 Corners */}
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 28,
            color: accentColor,
            fontSize: 20,
            display: 'flex',
            opacity: 0.8,
          }}
        >
          +
        </div>
        <div
          style={{
            position: 'absolute',
            top: 24,
            right: 28,
            color: accentColor,
            fontSize: 20,
            display: 'flex',
            opacity: 0.8,
          }}
        >
          +
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: 28,
            color: accentColor,
            fontSize: 20,
            display: 'flex',
            opacity: 0.8,
          }}
        >
          +
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            right: 28,
            color: accentColor,
            fontSize: 20,
            display: 'flex',
            opacity: 0.8,
          }}
        >
          +
        </div>

        {/* Top Accent Line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            display: 'flex',
            background: `linear-gradient(90deg, transparent 0%, ${accentColor} 30%, ${accentColor} 70%, transparent 100%)`,
          }}
        />

        {/* Top HUD Status Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 13,
              letterSpacing: '0.18em',
              color: 'rgba(236, 232, 225, 0.7)',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                backgroundColor: accentColor,
                borderRadius: '50%',
                display: 'flex',
                boxShadow: `0 0 10px ${accentColor}`,
              }}
            />
            <span>SYS.ONLINE // ARCHERY TOURNAMENT MANAGEMENT</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
              letterSpacing: '0.18em',
              color: 'rgba(236, 232, 225, 0.6)',
            }}
          >
            <span>LOC // GARUT_WEST_JAVA</span>
            <span style={{ color: accentColor, fontWeight: 'bold' }}>
              [+07:00_WIB]
            </span>
          </div>
        </div>



        {/* Main Content Area */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            zIndex: 10,
            margin: 'auto 0',
          }}
        >
          {/* Left Text Block */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              maxWidth: 780,
            }}
          >
            {/* Pill Badge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '6px 14px',
                backgroundColor: 'rgba(255, 70, 85, 0.1)',
                border: '1px solid rgba(255, 70, 85, 0.4)',
                marginBottom: 20,
                alignSelf: 'flex-start',
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: accentColor,
                  display: 'flex',
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  letterSpacing: '0.22em',
                  color: '#ECE8E1',
                  fontWeight: 'bold',
                }}
              >
                {kicker}
              </span>
            </div>

            {/* Display Headline */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontFamily: 'Oswald, sans-serif',
                fontSize: 66,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  color: '#ECE8E1',
                  textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                }}
              >
                {config.titleLine1}
              </span>
              <span
                style={{
                  color: accentColor,
                  textShadow: `0 0 35px ${accentColor}85`,
                }}
              >
                {config.titleLine2}
              </span>
            </div>

            {/* Sub-Headline */}
            <p
              style={{
                fontSize: 20,
                color: 'rgba(236, 232, 225, 0.78)',
                lineHeight: 1.45,
                margin: 0,
                maxWidth: 700,
                fontFamily: 'sans-serif',
              }}
            >
              {config.description}
            </p>
          </div>

          {/* Right Logo Section: Watermark & Card Perfectly Centered Together */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 380,
              height: 440,
              marginRight: 10,
            }}
          >
            {/* Watermark Logo - Centered in this container, spreading equally on both left & right! */}
            <img
              src={logoBase64}
              alt=""
              style={{
                position: 'absolute',
                width: 360,
                height: 430,
                objectFit: 'contain',
                opacity: 0.10,
                filter: 'contrast(125%) drop-shadow(0 0 25px rgba(255, 70, 85, 0.25))',
              }}
            />

            {/* Tactical Card Centered on top of the watermark */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                padding: '24px 30px',
                backgroundColor: 'rgba(11, 14, 20, 0.8)',
                border: `1px solid ${accentColor}45`,
                boxShadow: `0 0 45px ${accentColor}25`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -1,
                  left: -1,
                  width: 12,
                  height: 12,
                  borderTop: `2px solid ${accentColor}`,
                  borderLeft: `2px solid ${accentColor}`,
                  display: 'flex',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: -1,
                  right: -1,
                  width: 12,
                  height: 12,
                  borderTop: `2px solid ${accentColor}`,
                  borderRight: `2px solid ${accentColor}`,
                  display: 'flex',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: -1,
                  left: -1,
                  width: 12,
                  height: 12,
                  borderBottom: `2px solid ${accentColor}`,
                  borderLeft: `2px solid ${accentColor}`,
                  display: 'flex',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: -1,
                  right: -1,
                  width: 12,
                  height: 12,
                  borderBottom: `2px solid ${accentColor}`,
                  borderRight: `2px solid ${accentColor}`,
                  display: 'flex',
                }}
              />

              <img
                src={logoBase64}
                alt="Logo Sangsakala"
                style={{
                  width: 140,
                  height: 200,
                  objectFit: 'contain',
                  filter: `drop-shadow(0 0 20px ${accentColor}45)`,
                }}
              />

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: 12,
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  paddingTop: 10,
                  width: '100%',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    color: '#ECE8E1',
                  }}
                >
                  SANGSAKALA
                </span>
                <span
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.25em',
                    color: accentColor,
                    marginTop: 2,
                    fontWeight: 'bold',
                  }}
                >
                  PRECISION ARCHERY
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Chips Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            zIndex: 10,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: 18,
          }}
        >
          {/* Feature Chips */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            {chips.map((chip, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  fontSize: 12,
                  letterSpacing: '0.1em',
                  color: '#ECE8E1',
                }}
              >
                <span style={{ color: accentColor }}>[ {chip.icon} ]</span>
                <span>{chip.label}</span>
              </div>
            ))}
          </div>

          {/* Telemetry Indicator */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 11,
              letterSpacing: '0.2em',
              color: 'rgba(236, 232, 225, 0.45)',
            }}
          >
            <span>EDITION // 2026</span>
            <span>•</span>
            <span style={{ color: accentColor }}>SYSTEM VERIFIED</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Oswald',
          data: oswaldBold,
          style: 'normal',
          weight: 700,
        },
        {
          name: 'Share Tech Mono',
          data: shareTechMono,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  );
}
