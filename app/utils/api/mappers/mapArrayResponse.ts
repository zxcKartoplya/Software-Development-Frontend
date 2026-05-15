export const mapArrayResponse = <TDto, TModel>(
  dtoList: TDto[],
  mapper: (dto: TDto) => TModel,
): TModel[] => dtoList.map(mapper)
