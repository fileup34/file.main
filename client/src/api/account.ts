// ../../../api/account.js

import axiosApi from "./axiosApi";

export async function updateAccountDetails(data) {
    const req = await axiosApi.post("https://file-energy-api.vercel.app/api/user", data);
    return req.data;
}

export async function getUser(id) {
    const req = await axiosApi.get(`https://file-energy-api.vercel.app/api/user?id=${id}`);
    return req.data;
}

export async function currentSubscription()
{
    const req = await axiosApi.get("/user/subscription")
    return req.data
}


export async function getUserInvoices() {
    const req = await axiosApi.get("/user/invoices")
    return req.data
}

export async function updateUserPassword(data: any)
{
    const req = await axiosApi.post("/user/update-password", data)
    return req.data
}

export async function getUserChatRoomList()
{
    const req = await axiosApi.get("/user/chat-list")
    return req.data
}

export async function getChatRoom(uuid: string)
{
    const req = await axiosApi.get(`https://file-energy-api.vercel.app/api/chat/${uuid}`)
    return req.data
}

export async function sendPrompt(id: string, message: string) {
    try {
      const response = await axiosApi.post(`https://file-energy-api.vercel.app/api/chat/${id}`, { message }, {
        timeout: 300000, // 5 minutes
      });
      return response.data.message.value;
    } catch (error) {
      console.error('Error sending prompt:', error);
      throw error;
    }
  }
export async function stopPrompt(uuid: string)
{
    const req = await axiosApi.post(`/user/chat/${uuid}/stop`)

    return req
}

export async function clearChatHistory(uuid: string)
{
    const req = await axiosApi.post(`/user/chat/${uuid}/clear-history`)

    return req
}

export async function deleteChatRoom(uuid: string)
{
    const req = await axiosApi.delete(`/user/chat/${uuid}/delete`)

    return req
}


export async function updateAIModelSettings()
{
    const req = await axiosApi.post("/user/chat/ai-model-settings/update", [])
    return req
}

// Activate free subscription
export async function subscribeToFreePlan(plan_id: string)
{
    const req = await axiosApi.post("/user/afp", {plan_id})
    return req
}
