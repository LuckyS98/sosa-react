import React, { useState } from 'react'

function Button () {
    return (
        <button className="btn btn-primary">
            <span className="btn-text">Realizar Pedido!</span>
            <span className="btn-icon">🛒</span>
        </button>
    );
}


export default Button;