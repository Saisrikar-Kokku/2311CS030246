import { Log } from '../utils/logger';

const BASE_URL = 'http://4.224.186.213/evaluation-service';

const registerPayload = {
  email: "2311cs030246@mallareddyuniversity.ac.in",
  name: "KOKKU SAISRIKAR",
  mobileNo: "7674914011",
  githubUsername: "Saisrikar-Kokku",
  rollNo: "2311cs030246",
  accessCode: "xpQddd"
};

export const fetchAuthToken = async (clientId: string, clientSecret: string): Promise<boolean> => {
  try {
    const response = await fetch(`${BASE_URL}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...registerPayload,
        clientID: clientId,
        clientSecret: clientSecret
      })
    });

    const data = await response.json();
    console.log('Auth response:', data);

    if (data.access_token) {
      localStorage.setItem('access_token', data.access_token);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Auth failed:', error);
    return false;
  }
};

export const runCompleteAuthSetup = async (): Promise<boolean> => {
  try {
    const clientID = "20b8acf9-be59-46b3-b141-53c84000c1d1";
    const clientSecret = "XDYwJmnAYQuSPqQJ";
    return await fetchAuthToken(clientID, clientSecret);
  } catch (error) {
    console.error('Auth setup failed', error);
    return false;
  }
};
