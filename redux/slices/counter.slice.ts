import {createSlice} from "@reduxjs/toolkit"

const initialState ={
    value :0,
}

const counterSlice = createSlice({
    name:"counter",
    initialState,
    // hàm xử lý các tác vụ đồng bộ(cập nhật lại state -> không gọi API)
    reducers:{
        // định nghĩa các phương thức đồng bộ
        increase(state){
            state.value += 1;
        },
        decrease(state){
            state.value -= 1;
        }

    },
    // hàm để xử lý các tác vụ bất đồng bộ (cập nhật lại state -> gọi API)
    extraReducers(builder) {
        
    },
})

// export các thông tin của slice ra bên ngoài
export default counterSlice.reducer; // làm như này để bên ngoài hiểu đây là 1 reducer

// export các phương thức đồng bộ 
export const { increase, decrease} = counterSlice.actions;