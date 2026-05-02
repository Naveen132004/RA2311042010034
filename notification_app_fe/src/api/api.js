const API_URL = "http://20.207.122.201/evaluation-service/notifications";

export async function fetchNotifications(token) {
    const headers = {};
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(API_URL, { headers });
    const data = await res.json();
    return data.notifications || data || [];
}
