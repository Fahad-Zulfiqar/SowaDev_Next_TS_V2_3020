import React, { useState } from 'react'
import { pushCheckedItems, unPushCheckItems } from '../redux/stockSlice';
import { useDispatch ,useSelector} from 'react-redux';

import { RootState } from '../../../../../../redux/store';
const CheckBox = (props: { rowData: { SKU_MANUFACTURE: string | undefined; }; }) => {
  const dispatch = useDispatch();
  const checkedItems = useSelector((state:RootState) => state.stockSlices.checkedItems);

  const isChecked = checkedItems.some((item) => item.SKU_MANUFACTURE === props.rowData.SKU_MANUFACTURE)


  const checkBoxChangeHandler = (e: { target: { checked: any; }; }) => {
    if (e.target.checked) {
      dispatch(pushCheckedItems({ ...props.rowData }));
    } else {
      dispatch(unPushCheckItems(props.rowData.SKU_MANUFACTURE));
    }
  }
  return (
    <div className='w-full'><input checked={isChecked} id={props.rowData.SKU_MANUFACTURE} type="checkbox" onChange={checkBoxChangeHandler} /></div>
  )
}

export default CheckBox