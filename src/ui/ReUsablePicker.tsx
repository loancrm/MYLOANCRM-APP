import React from 'react';
import { Picker } from '@react-native-picker/picker';

type DropdownProps = {
  selectedValue: string | number;
  onValueChange: (itemValue: string | number, itemIndex: number) => void;
  items: any[];
  enabled?: boolean;
  style?: object;
};

const DropdownPicker: React.FC<DropdownProps> = ({
  selectedValue,
  onValueChange,
  items,
  enabled = true,
  style,
}) => {
  return (
    <Picker
      selectedValue={selectedValue}
      onValueChange={onValueChange}
      enabled={enabled}
      style={style}
    >
      {items.map((item) => (
        <Picker.Item label={item?.name} value={item.id} key={String(item.id)} />
      ))}
    </Picker>
  );
};

export default DropdownPicker;
