export const parseRawDataToListing = (rawData: any[]) => {
  return rawData.map(raw => {
    const source = raw['_source']
    return {
      image: "",
      category: source['category.lvl0']['slug'],
      price: source['extraFields']['price'],
      extraFields: source['extraFields'] ,
      title: source['title'],
      title_l1: source['title_l1'],
      description: source['description'],
      description_l1: source['description'],
      city: {name: source['location.lvl1']['name'], name_l1: source['location.lvl1']['name']},
      town: {name: source['location.lvl2']['name'], name_l1: source['location.lvl2']['name']}
    }
  })
};
