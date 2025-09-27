const BASE_URL = `http://192.168.1.4:3000/api`;

export const sendFeedback = async (feedbackData) => {
  try {
    const response = await fetch(`${BASE_URL}/send-feedback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(feedbackData),
    });

    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }

    return response;
  } catch (error) {
    console.error("Lỗi khi gửi phản hồi:", error);
    throw error;
  }
};
