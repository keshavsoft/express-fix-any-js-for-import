// import alterFile from "./common/AlterFile/index.js";
import validateCheckLines from "./validateCheckLines.js";
import alterFileForImport from "./common/AlterFileForImport/index.js";

const updateAppJs = ({ inJsFilePath, inCheckLines,
    showLog = false }) => {

    const localCheckLines = inCheckLines;

    validateCheckLines(localCheckLines);

    const importResult = alterFileForImport({
        jsFilePath: inJsFilePath,
        toInsertLine: localCheckLines.importLines.toInsertLine,
        duplicationCheck: localCheckLines.importLines.duplicationCheck,
        insertAfter: localCheckLines.importLines.insertAfter,
        showLog
    });

    return { importResult, useResult };
};

export default updateAppJs;