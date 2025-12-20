import pandas as pd
import numpy as np

def update(df, result):
    df.fillna('', inplace = True)
    result.update([df.columns.values.tolist()] + df.values.tolist())


def process_student_grades(student_df : pd.DataFrame, result) -> None:
    ''''''
    student_df.loc[student_df['student_grade_other'].str.contains('9') 
             | student_df['student_grade_other'].str.contains('nine', case = False), 'student_grade'] = '9th Grade'
    student_df.loc[student_df['student_grade_other'].str.contains('10') 
                | student_df['student_grade_other'].str.contains('ten', case = False), 'student_grade'] = '10th Grade'
    student_df.loc[student_df['student_grade_other'].str.contains('11') 
                | student_df['student_grade_other'].str.contains('eleven', case = False), 'student_grade'] = '11th Grade'
    student_df.loc[student_df['student_grade_other'].str.contains('12') 
                | student_df['student_grade_other'].str.contains('twelve', case = False), 'student_grade'] = '12th Grade'
    student_df.loc[student_df['student_grade_other'].str.contains('college', case = False, na = False), 'student_grade'] = 'College'
    updated_df = student_df[['ID', 'Title', 'Date Created', 'student_grade']]
    update(updated_df, result)


def process_tutor_grades(tutor_df : pd.DataFrame, result) -> None:
    ''''''
    updated_df = tutor_df[['ID', 'Title', 'Date Created', 'profile_group_grade']]
    update(updated_df, result)

    
    

