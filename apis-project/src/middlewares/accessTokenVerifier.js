import axios from "axios";

export async function verifyGoogleAccessToken(accessToken) {
  const res = await axios.get(
    "https://www.googleapis.com/oauth2/v3/userinfo",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return {
    googleId: res.data.sub,
    email: res.data.email,
    name: res.data.name,
    picture: res.data.picture,
  };
}
