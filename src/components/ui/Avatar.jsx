import { getInitials } from "@/utils/format";

const SIZES = { sm: 32, md: 38, lg: 64 };
const FONT = { sm: 11, md: 12, lg: 18 };

const Avatar = ({ user, size = "md" }) => {
  const px = SIZES[size];
  const fs = FONT[size];
  const base = { width: px, height: px, borderRadius: "50%", flexShrink: 0 };

  if (user?.picture) {
    return (
      <img
        src={user.picture}
        alt="avatar"
        width={px}
        height={px}
        style={{ ...base, objectFit: "cover" }}
      />
    );
  }

  return (
    <div
      style={{
        ...base,
        background: "#3a7a58",
        color: "#fff",
        fontSize: fs,
        fontWeight: 700,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {getInitials(user?.email)}
    </div>
  );
};

export default Avatar;
