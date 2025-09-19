import axios from "./axios";

export const getMarket = async () => {
    const response = await axios.get("/market");
    return response.data;
};

export const insertMarket = async (marketData) => {
  try {
    const res = await axios.post("/market", marketData); 
    return res.data;
  } catch (err) {
    throw err;
  }
};

export const updateMarket = async (id, marketData) => {
  const res = await axios.put(`/market/${id}`, marketData);
  return res.data;
};

export const deleteMarket = async (id) => {
  const res = await axios.delete(`/market/${id}`);
  return res.data;
};