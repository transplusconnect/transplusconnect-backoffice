class getAssets {
  getIcons = (assetName: string) => {
    const path : string = `/src/assets/icons/${assetName}`;
    try {
      const modules = import.meta.glob("/src/assets/icons/*", {eager:true});
      const mod = modules[path] as { default:string};
      if (mod) {
        return mod.default
      }
    }catch (error){
      console.error(`Asset not found at path: ${path}`);
      return "";
    }

  }

  getImages = (assetName: string) => {
    const path : string = `/src/assets/images/${assetName}`;
    try {
      const modules = import.meta.glob("/src/assets/images/*", {eager:true});
      const mod = modules[path] as { default:string};
      if (mod) {
        return mod.default
      }
    }catch (error){
      console.error(`Asset not found at path: ${path}`);
      return "";
    }
  }

}

export default getAssets;
