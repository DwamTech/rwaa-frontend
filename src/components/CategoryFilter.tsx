import styles from "./CategoryFilter.module.css";

type CategoryOption = { value: string; label: string };

type CategoryFilterProps = {
  action: string;
  label: string;
  name?: string;
  options: CategoryOption[];
  value: string;
};

export default function CategoryFilter({ action, label, name = "category", options, value }: CategoryFilterProps) {
  if (options.length === 0) return null;

  return (
    <form className={styles.filter} action={action} method="get">
      <label className={styles.filterField}>
        <span>{label}</span>
        <span className={styles.selectWrap}>
          <select name={name} defaultValue={options.some((option) => option.value === value) ? value : ""}>
            <option value="">جميع التصنيفات</option>
            {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </span>
      </label>
      <button className={styles.filterApply} type="submit">تطبيق</button>
      {value && <a className={styles.filterReset} href={action}>إلغاء الفلتر</a>}
    </form>
  );
}
