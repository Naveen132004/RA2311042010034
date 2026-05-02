// stage1.js - Notification Priority Logic

async function getNotifications() {
    const res = await fetch("http://20.207.122.201/evaluation-service/notifications");
    const data = await res.json();
    return data.notifications;
}

const weight = {
    Placement: 3,
    Result: 2,
    Event: 1
};

function sortNotifications(notifications) {
    return notifications.sort((a, b) => {
        if (weight[b.Type] !== weight[a.Type]) {
            return weight[b.Type] - weight[a.Type];
        }
        return new Date(b.Timestamp) - new Date(a.Timestamp);
    });
}

async function main() {
    const notifications = await getNotifications();
    const sorted = sortNotifications(notifications);
    const top10 = sorted.slice(0, 10);

    console.log("Top 10 Notifications:", top10);
}

main();
