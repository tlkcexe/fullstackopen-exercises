import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
  name: 'notification',
  initialState: '',
  reducers: {
    setNotif(state, action) {
      return action.payload
    },
    clearNotif() {
      return ''
    }
  }
})

export const { setNotif, clearNotif } = notificationSlice.actions

export const setNotification = (message, timeInSeconds) => {
  return dispatch => {
    dispatch(setNotif(message))
    setTimeout(() => {
      dispatch(clearNotif())
    }, timeInSeconds * 1000)
  }
}

export default notificationSlice.reducer