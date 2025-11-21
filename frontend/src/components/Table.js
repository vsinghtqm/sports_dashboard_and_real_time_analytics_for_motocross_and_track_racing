import React, { useMemo } from "react";
import StringHelper from "../helpers/string";

const Table = ({
  data,
  columns,
  highlightRowRules,
  hideRowRules,
  lightBg = false,
  outlineAllActiveSectors = true,
}) => {
  const memoData = useMemo(() => data || [], [data]);
  const memoCols = useMemo(() => columns || [], [columns]);

  const evaluateRule = (item, rule) => {
    const itemValue = item[rule.Accessor];
    const ruleValue = rule.Value;
    if (rule.parseMethod) return rule.parseMethod(itemValue) === ruleValue;
    switch (rule.Comparator) {
      case ">":
        return itemValue > ruleValue;
      case "<":
        return itemValue < ruleValue;
      case ">=":
        return itemValue >= ruleValue;
      case "<=":
        return itemValue <= ruleValue;
      case "==":
        return itemValue === ruleValue;
      case "!=":
        return itemValue !== ruleValue;
      default:
        return false;
    }
  };

  const shouldHideRow = (item) => {
    if (!hideRowRules || hideRowRules.length === 0) return false;
    return hideRowRules.some((rule) => evaluateRule(item, rule));
  };

  const shouldHighlightRow = (item) => {
    if (!highlightRowRules || highlightRowRules.length === 0) return false;
    return highlightRowRules.some((rule) => item[rule.Accessor] === rule.Value);
  };

  const getHighlightColor = (item) => {
    if (!highlightRowRules || highlightRowRules.length === 0) return {};
    const matched = highlightRowRules.find(
      (rule) => item[rule.Accessor] === rule.Value
    );
    return matched
      ? { color1: matched.colorCode1, color2: matched.colorCode2 }
      : {};
  };

  return (
    <div>
      <div className="flow-root">
        <div className="overflow-auto custom-scrollbar h-[424px]">
          <div className="inline-block min-w-full py-2 align-middle">
            <table className="min-w-full divide-y divide-white border-separate border-spacing-y-2">
              <thead className="sticky top-0 bg-[#2c2c2c]">
                <tr>
                  {memoCols.map((column) => (
                    <th
                      key={
                        column.Header?.replace(/\s+/g, "_") || column.Accessor
                      }
                      scope="col"
                      className={`py-3.5 pl-4 pr-1 min-w-[80px] text-left text-sm font-semibold ${
                        lightBg ? "text-black" : "text-white"
                      } sm:pl-2`}
                    >
                      {column.Header ??
                        StringHelper.capitalizeFirstLetter(column.Accessor)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="overflow-visible">
                {memoData.map((item, rowIndex) => {
                  if (!item || shouldHideRow(item)) return null;

                  const highlightRow = shouldHighlightRow(item);
                  const { color1 } = getHighlightColor(item);

                  // Row class logic
                  const rowClasses = ["my-1"];
                  if (highlightRow) {
                    if (color1) rowClasses.push(color1);
                    else if (lightBg) rowClasses.push("bg-sky-500/[.06]");
                  }

                  return (
                    <tr
                      key={item.id ?? rowIndex}
                      className={rowClasses.join(" ")}
                    >
                      {memoCols.map((column) => {
                        const rawValue = item[column.Accessor];

                        const content = (() => {
                          if (typeof column.Cell === "function") {
                            return column.Cell({ value: rawValue, row: item });
                          }

                          if (typeof column.Mutate === "function") {
                            const mutated = column.Mutate(rawValue) ?? "";
                            if (
                              mutated.length === 0 &&
                              column.FallbackAccessor
                            ) {
                              const fallbackRaw = item[column.FallbackAccessor];
                              return (
                                <span
                                  className={`${
                                    highlightRow
                                      ? "text-white"
                                      : lightBg
                                      ? "text-black"
                                      : "text-white"
                                  } text-opacity-70`}
                                >
                                  {column.Mutate(fallbackRaw)}
                                </span>
                              );
                            }
                            return mutated;
                          }

                          return rawValue;
                        })();

                        const hasBorder =
                          column.BorderComparator &&
                          item[column.BorderComparator.Accessor] ===
                            column.BorderComparator.Value;

                        return (
                          <td
                            key={
                              column.Header?.replace(/\s+/g, "_") ||
                              column.Accessor
                            }
                          >
                            <div
                              className={`whitespace-nowrap border2 px-2 py-2 text-sm ${
                                column.className ?? ""
                              } ${
                                highlightRow
                                  ? lightBg
                                    ? "text-blue-500 font-bold"
                                    : "text-white"
                                  : lightBg
                                  ? "text-black"
                                  : "text-white"
                              } ${
                                hasBorder &&
                                (outlineAllActiveSectors || highlightRow)
                                  ? "shadow-highlight rounded"
                                  : ""
                              }`}
                            >
                              {content}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Table;
