import React, { useState } from 'react';

function ColorPicker(){

    const [color, setColor] = useState("#000000");

    const handleColorChange =(event) =>{
        setColor(event.target.value);
    }

    return(
        <div className="color-picker">
            <p className="picker-label">Pick a color</p>
            <input
                className="color-input"
                type="color"
                value={color}
                onChange={handleColorChange}
            />
            <p className="color-output" style={{ color }}>
                This text is in the selected color
            </p>
        </div>
    );
}

export default ColorPicker;