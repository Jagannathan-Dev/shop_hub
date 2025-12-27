import React, { memo } from "react";

const CustomText = memo(({ children, style }) => {
    return (
        <Text>
            {children}
        </Text>
    )
})

export default CustomText;