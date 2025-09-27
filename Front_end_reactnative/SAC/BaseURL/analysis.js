import axios from "axios";
import BASE_URL_AI from "../api/apiAI";

export const getDisease = async (data) => {
  try {
    // Send the data payload in the POST request
    const response = await axios.post(`${BASE_URL_AI}/predict`, data);
    return response.data; // Return the response data from the API
  } catch (error) {
    // Handle error and return the response error (if exists)
    if (error.response) {
      return error.response.data; // Return the error message from the API response
    } else {
      // If no response from the API, return a general error message
      return {
        message: "An error occurred while fetching the disease prediction.",
      };
    }
  }
};
