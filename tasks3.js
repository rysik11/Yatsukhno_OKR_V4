function getCityList(data) {
    const allCities = Object.values(data).flat();
    const resultString = allCities.join(', ');
    console.log(resultString);
    return resultString;
}
const countries = {
    "Russia": ["Moscow", "Petersburg"],
    "France": ["Paris", "Lyon"]
};
getCityList(countries);