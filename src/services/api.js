// src/services/api.js
const API_BASE_URL = 'http://localhost:8000/api';

/**
 * 获取原始数据
 * @param {string} type - 'fleetfuel' or 'efid'
 * @returns {Promise<Object>}
 */
export async function getRawData(type) {
  try {
    const response = await fetch(`${API_BASE_URL}/raw-data?type=${type}`);
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error?.message || 'Failed to fetch raw data');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching raw data:', error);
    throw error;
  }
}

/**
 * 运行计算并获取结果
 * @param {string} sessionId - Session ID
 * @returns {Promise<Object>}
 */
export async function getCalculatedData(sessionId) {
  try {
    const response = await fetch(`${API_BASE_URL}/calculated-data?sessionId=${sessionId}`);
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error?.message || 'Failed to fetch calculated data');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching calculated data:', error);
    throw error;
  }
}

/**
 * 生成一个简单的 session ID
 * @returns {string}
 */
export function generateSessionId() {
  return `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
