import { useState } from 'react';
import Box from './Box';

const updateImageToShow = (images, index, callback): void => {
    const newImages = [...images];
    newImages[index] = {
        ...newImages[index],
        show: true,
    };
    callback(newImages);
}

export default function Grid({data}) {
    const [peekId, setPeekId] = useState(-1);
    const [images, setImages] = useState(data);
    const boxClickHandler = (index) => {
        if (peekId === index) {
            // lock the box to show the image
            updateImageToShow(images, index, setImages)
        } else {
            setPeekId(index);
        }
    }
    return (
        <div className="grid">
            {images.map((imageData, index) => (
                <Box
                    key={index}
                    data={imageData}
                    index={index}
                    peekId={peekId}
                    clickHandler={boxClickHandler}
                />
            ))}
        </div>
    );
}