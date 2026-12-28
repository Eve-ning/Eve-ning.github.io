const isRecord = value => typeof value === "object" && value !== null && !Array.isArray(value);
const isStringList = value => Array.isArray(value) && value.length > 0
    && value.every(item => typeof item === "string" && item.trim().length > 0);

export const validateProjectMetadata = (metadata, {allowProjectMetadata, requireComplete = false}) => {
    const errors = [];
    const hasMetadata = ["disciplines", "languages", "technologyGroups"]
        .some(key => metadata[key] !== undefined);
    if (!allowProjectMetadata) {
        if (hasMetadata) errors.push("project metadata is only valid for project entries.");
        return {errors};
    }

    const result = {errors};
    for (const key of ["disciplines", "languages"]) {
        const values = metadata[key];
        if (values === undefined) {
            if (requireComplete && hasMetadata) errors.push(`featured projects need a "${key}" list.`);
        } else if (!isStringList(values)) {
            errors.push(`"${key}" must be a non-empty list of strings.`);
        } else if (new Set(values).size !== values.length) {
            errors.push(`"${key}" must not contain duplicates.`);
        } else {
            result[key] = values;
        }
    }

    const groups = metadata.technologyGroups;
    if (groups === undefined) {
        if (requireComplete && hasMetadata) errors.push('featured projects need "technologyGroups".');
    } else if (!Array.isArray(groups) || groups.length === 0) {
        errors.push('"technologyGroups" must be a non-empty list.');
    } else {
        const labels = new Set();
        let valid = true;
        for (const group of groups) {
            if (!isRecord(group) || typeof group.label !== "string" || !group.label.trim()
                || !isStringList(group.items)) {
                errors.push("each technology group needs a label and non-empty string items.");
                valid = false;
                continue;
            }
            if (labels.has(group.label)) {
                errors.push('"technologyGroups" must not repeat group labels.');
                valid = false;
            }
            labels.add(group.label);
            if (new Set(group.items).size !== group.items.length) {
                errors.push(`technology group "${group.label}" has duplicate items.`);
                valid = false;
            }
        }
        if (valid) result.technologyGroups = groups;
    }
    return result;
};
