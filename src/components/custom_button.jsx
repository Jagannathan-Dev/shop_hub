import React, { memo } from 'react';
import { Pressable } from 'react-native';
import { View } from 'react-native/types_generated/index';

const CustomButton = memo(({ label, onClick, disabled }) => {
    return (
        <Pressable>
            <View>

            </View>
        </Pressable>
    )
})

export default CustomButton;