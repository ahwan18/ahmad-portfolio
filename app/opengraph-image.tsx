import { ImageResponse } from "next/og";

export const alt = "Ahmad Kurniawan Ibrahim portfolio social preview";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          color: "#f1f1ee",
          backgroundColor: "#0e0f11",
          fontFamily:
            'Barlow, "Barlow Condensed", ui-sans-serif, system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "880px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "22px",
              fontWeight: 600,
              color: "#4d8bff",
              letterSpacing: "0.02em",
            }}
          >
            <div
              style={{
                width: "18px",
                height: "4px",
                backgroundColor: "#4d8bff",
              }}
            />
            STIKOM EL-RAHMA · Apple Developer Academy Alumnus
          </div>

          <div
            style={{
              fontSize: "86px",
              lineHeight: 0.94,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#f1f1ee",
            }}
          >
            Ahmad Kurniawan Ibrahim
          </div>

          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.38,
              maxWidth: "820px",
              color: "#a1a39e",
            }}
          >
            Shipping iOS, Android, and full-stack web products with measured user validation.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "24px",
            borderTop: "1px solid #202327",
            paddingTop: "28px",
          }}
        >
          <div
            style={{
              fontSize: "22px",
              color: "#a1a39e",
            }}
          >
            DreamRank · HueMen · S.I.R.A.J · InternTrack · Full-stack
          </div>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#6ba0ff",
            }}
          >
            ahmadkurniawanibrahim@gmail.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
