import api from "../api/axios";

export const getAllStoreSummary = async () => {
    try {
        const response = await api.get("/store/getAll-store-summary");

        // console.log("STORE SUMMARY RESPONSE:", response.data);

        return response.data;
    } catch (error) {
        console.error("Error fetching store summary:", error);
        throw error;
    }
};
