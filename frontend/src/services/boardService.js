import api from './api'

export const boardService = {
  // Boards
  async getBoards() {
    const { data } = await api.get('/boards/')
    return data
  },
  async getBoard(id) {
    const { data } = await api.get(`/boards/${id}`)
    return data
  },
  async createBoard(boardData) {
    const { data } = await api.post('/boards/', boardData)
    return data
  },
  async updateBoard(id, boardData) {
    const { data } = await api.patch(`/boards/${id}`, boardData)
    return data
  },
  async deleteBoard(id) {
    await api.delete(`/boards/${id}`)
  },

  // Lists (columns)
  async createList(boardId, title) {
    const { data } = await api.post(`/boards/${boardId}/lists/`, { title })
    return data
  },
  async updateList(boardId, listId, listData) {
    const { data } = await api.patch(`/boards/${boardId}/lists/${listId}`, listData)
    return data
  },
  async deleteList(boardId, listId) {
    await api.delete(`/boards/${boardId}/lists/${listId}`)
  },

  // Cards
  async createCard(listId, cardData) {
    const { data } = await api.post(`/lists/${listId}/cards/`, cardData)
    return data
  },
  async updateCard(listId, cardId, cardData) {
    const { data } = await api.patch(`/lists/${listId}/cards/${cardId}`, cardData)
    return data
  },
  async deleteCard(listId, cardId) {
    await api.delete(`/lists/${listId}/cards/${cardId}`)
  },
}
