import os
import shutil
from uuid import uuid4


UPLOAD_FOLDER = "uploads"


if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)



def save_file(file):

    file_extension = file.filename.split(".")[-1]

    new_filename = f"{uuid4()}.{file_extension}"

    file_path = os.path.join(
        UPLOAD_FOLDER,
        new_filename
    )


    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )


    return file_path



def delete_file(file_path):

    if os.path.exists(file_path):
        os.remove(file_path)

        return True

    return False



def get_file_size(file_path):

    if os.path.exists(file_path):

        size = os.path.getsize(file_path)

        return size

    return 0