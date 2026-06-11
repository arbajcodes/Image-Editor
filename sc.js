let filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
  
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    hueRotation: {
        value: 100,
        min: 0,
        max: 360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
}
const filterContainer = document.querySelector(".filters-cont")
const imageCanvas = document.querySelector("#image-canvas")
const imageInput = document.querySelector("#image-input")
const canvasCtx = imageCanvas.getContext("2d")
const imgPlaceholder = document.querySelector(".placeholder")
const resetFilterBtn = document.querySelector("#reset-btn")
const downloadFilterBtn = document.querySelector("#downlaod-btn")
const presetContainer = document.querySelector(".presets")
let file = null;
let image = null;
function createFilterElement(name, unit, value, min, max) {
    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.id = name
    input.value = value
    input.min = min
    input.max = max

    const p = document.createElement("p")
    p.innerText = name
    input.addEventListener("input", (e) => {
        filters[name].value = input.value;
        applyFilter()
    })
    div.appendChild(p)
    div.appendChild(input)

    return div
}

function createFilter() {
    Object.keys(filters).forEach(key => {
        const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max,)
        filterContainer.appendChild(filterElement)
    })
}
createFilter()

imageInput.addEventListener("change", (e) => {
    file = e.target.files[0]
    imageCanvas.style.display = "block"
    imgPlaceholder.style.display = "none"
    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {
        image = img
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img, 0, 0)
    }
})

function applyFilter() {
    if(!image) return
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)
    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})`.trim()

    canvasCtx.drawImage(image, 0, 0)
}

resetFilterBtn.addEventListener("click", () => {
    filters = {
        brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        exposure: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        hueRotation: {
            value: 100,
            min: 0,
            max: 360,
            unit: "deg"
        },
        blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px"
        },
        grayscale: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%"
        },
        invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
    }
    applyFilter()
     filterContainer.innerHTML = ""
    createFilter()
})

downloadFilterBtn.addEventListener("click",()=>{
    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})

const presets = {
    original: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },
    drama: {
        brightness: 90,
        contrast: 150,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },
    vintage: {
        brightness: 110,
        contrast: 85,
        saturation: 75,
        hueRotation: 15,
        blur: 0,
        grayscale: 0,
        sepia: 40,
        opacity: 100,
        invert: 0,
    },
    oldSchool: {
        brightness: 95,
        contrast: 90,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 20,
        opacity: 100,
        invert: 0,
    },
    faded: {
        brightness: 120,
        contrast: 75,
        saturation: 70,
        hueRotation: 0,
        blur: 0,
        grayscale: 10,
        sepia: 15,
        opacity: 90,
        invert: 0,
    },
    vivid: {
        brightness: 110,
        contrast: 120,
        saturation: 180,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },
    cold: {
        brightness: 105,
        contrast: 110,
        saturation: 90,
        hueRotation: 200,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },
    warm: {
        brightness: 110,
        contrast: 105,
        saturation: 120,
        hueRotation: 340,
        blur: 0,
        grayscale: 0,
        sepia: 25,
        opacity: 100,
        invert: 0,
    },
    noir: {
        brightness: 80,
        contrast: 160,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },
    dream: {
        brightness: 130,
        contrast: 80,
        saturation: 130,
        hueRotation: 30,
        blur: 1,
        grayscale: 0,
        sepia: 10,
        opacity: 95,
        invert: 0,
    },
    horror: {
        brightness: 70,
        contrast: 170,
        saturation: 50,
        hueRotation: 0,
        blur: 0,
        grayscale: 30,
        sepia: 0,
        opacity: 100,
        invert: 10,
    },
    retro: {
        brightness: 105,
        contrast: 95,
        saturation: 85,
        hueRotation: 20,
        blur: 0,
        grayscale: 0,
        sepia: 50,
        opacity: 100,
        invert: 0,
    },
}


Object.keys(presets).forEach(presetName=>{
   const presetbtn = document.createElement("button")
   presetbtn.classList.add("btn")
   presetbtn.innerHTML = presetName
   presetContainer.appendChild(presetbtn)

   presetbtn.addEventListener("click",()=>{
       const preset = presets[presetName]
       Object.keys(preset).forEach(filteName=>{
         filters[filteName].value = preset[filteName]
       })

       applyFilter()
       filterContainer.innerHTML = ""
       createFilter()
   })
})