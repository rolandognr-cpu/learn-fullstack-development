export const getDataByQueryParams = (vehicles, queryObj) => {
    const {year, make, model, color, used} = queryObj

    if (year) {
        vehicles = vehicles.filter(vehicle =>
            vehicle.year === parseInt(year)
        )
    }

    if (make) {
        vehicles = vehicles.filter(vehicle =>
            vehicle.make.toLowerCase() === make.toLowerCase()
        )
    }

    if (model) {
        vehicles = vehicles.filter(vehicle =>
            vehicle.model.toLowerCase() === model.toLowerCase()
        )
    }

    if (color) {
        vehicles = vehicles.filter(vehicle =>
            vehicle.color.toLowerCase() === color.toLowerCase()
        )
    }

    if (used) {
        vehicles = vehicles.filter(vehicle =>
            vehicle.used === JSON.parse(used.toLowerCase())
        )
    }

    return vehicles

}