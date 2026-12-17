# CVAT <> FiftyOne: Data-Centric Machine Learning with Two Open Source Tools

**TL;DR:** The quality of Deep Learning-based algorithms strongly depends on the quality of training data employed. This is especially true in the Computer Vision domain. Poor data quality leads to worse predictions, increased training times, and the need for bigger datasets. FiftyOne and CVAT can be used together to help you produce high-quality training data for your models. Keep reading to see how!

![](/assets/blog/data-centric/6385ea375061eef6b18fda58-logos.webp)

#### Introduction

Recently, the “Data-Centric movement” has been gaining popularity in the machine learning space. Over the last decade, improvements in machine learning primarily focused on models, while datasets remained largely fixed. As a community, we looked for better network architectures, created scalable models, and even implemented automatic architecture search. At present, however, the performance of our increasingly powerful models is limited by the datasets on which they are trained and validated.

In practice, datasets rarely stay fixed. They are constantly changing as more data is collected, annotated, and models are retrained. This iterative model improvement process is called Data Loop, illustrated in the image below.

![](/assets/blog/data-centric/6385e6eff9eb356c1dcaef4b-circle.webp)

It is generally established that the more high-quality data you feed into the model, the better performance it achieves. The estimations are (eg. [\[1\]](https://medium.com/towards-data-science/predicting-the-performance-of-deep-learning-models-9cb50cf0b62a), [\[2\]](https://arxiv.org/abs/1712.00409)) that to reduce the training error by half, you need four times more data. But there’s a tradeoff: the more data you use in the training, the more time is needed for the training itself, as well for the annotation. And, unlike model training, because the annotation process is largely human-led, it can’t be simply sped up by more performant hardware.

That’s why it is important to keep datasets just the right size to be able to annotate data quickly and with high quality. The smaller the dataset, the better the annotation quality required to achieve good training results. Annotations must not contradict each other and be accurate. Since the annotations are done by people, they require validation. And that’s where tools, like FiftyOne and CVAT, can greatly help.

[FiftyOne](https://fiftyone.ai/) is an open-source machine learning toolset that enables data science teams to improve the performance of their computer vision models by helping them curate high quality datasets, evaluate models, find mistakes, visualize embeddings, and get to production faster.

[CVAT](https://www.cvat.ai/) is one of the leading open-source solutions for annotating Computer Vision datasets. It allows you to create quality annotations for images, videos and 3D point clouds and prepare ready-to-use datasets. It has an [online platform](https://app.cvat.ai/) and [can be deployed](https://github.com/cvat-ai/cvat) on your computer or cluster. It is a scalable solution both for personal use and for big teams.

In this blog post we will demonstrate how you can use these tools to create high-quality annotations for a dataset, validate the annotations, and detect and fix problems.

Follow along with the code in this post through [this Colab notebook](https://colab.research.google.com/drive/1WsAwB5nC3YeTMCGBXNugxQShP613x3wm?usp=sharing).

#### Dataset Curation

To demonstrate a data-centric ML workflow, we will create an object detection dataset from raw image data. We will use images from the [MS COCO dataset](https://cocodataset.org/#home). This dataset is available in the [FiftyOne Dataset Zoo](https://voxel51.com/docs/fiftyone/user_guide/dataset_zoo/index.html). You can easily download custom subsets of the dataset and load them into FiftyOne. This dataset does have object-level annotations, but we will avoid using them in order to show how to annotate a dataset from scratch.

```javascript
import fiftyone as fo
import fiftyone.zoo as foz

dataset = foz.load_zoo_dataset(
    "coco-2017", split="validation", label_types=[],
)

# Visualize the dataset in FiftyOne
session = fo.launch_app(dataset)
```

While it is easy to load a large dataset into [FiftyOne for visualization](https://voxel51.com/docs/fiftyone/user_guide/app.html), it is much harder (and often a waste of time and money) to annotate an entire dataset. A better approach is to find a subset of data that would be valuable to annotate and start with that, adding samples as needed. A subset of a dataset can be useful if it contains an even distribution of visually unique samples, maximizing the informational content per image. For example, if you are training a dog detector, it would be better to use images from a range of different dog breeds rather than only using images of a single breed.

With FiftyOne, we can use the [FiftyOne Brain](https://voxel51.com/docs/fiftyone/user_guide/brain.html#visual-similarity) to find a subset of the unlabeled dataset with visually unique images.

```javascript
import fiftyone.brain as fob

# Generate embeddings
model = foz.load_zoo_model("clip-vit-base32-torch")
embeddings = dataset.compute_embeddings(model)

results = fob.compute_similarity(
    dataset, embeddings=embeddings, brain_key="image_sim"
)
results.find_unique(500)

unique_subset = dataset.select(results.unique_ids)
session.view = unique_subset
```

Then we visualize these unique samples in the [FiftyOne App](https://voxel51.com/docs/fiftyone/user_guide/app.html).

![](/assets/blog/data-centric/s4k9sk2bhvllrfuykums7f8xtm12fdgopv30h9dbllxwzkpmb2nygsqmzera8hi8yr-upxb3zbeca-lrspd47lkfpcgmc809sxjy8vibq5anjmaqc41q05digayrddeoh-4xbognzga2izxk6ubu6gs6nzebvlvuyx-og4h4oflvts7sivllcbz23d1fpg.webp)

Note: You can use the FiftyOne Brain [compute\_visualization()](https://voxel51.com/docs/fiftyone/user_guide/brain.html#visualizing-embeddings) method to visualize an interactive plot of your embeddings to identify other patterns in your dataset.

These visually unique images give us a diverse subset of samples for training, while at the same time reducing the amount of annotation that needs to be performed. As a result, this procedure can significantly lower annotation costs. Of course, there is a lower bound to the number of samples needed to sufficiently train your model, so you will want to iteratively add more unique samples to your dataset as needed.

#### Dataset Annotation

Now that we’ve decided on the subset of samples in the dataset that we want to annotate, it’s time to add some labels. We will be using CVAT, one of the leading open-source annotation tools, to create annotations on these samples. [CVAT and FiftyOne have a tight integration](https://voxel51.com/docs/fiftyone/integrations/cvat.html), allowing us to take the subset of unique samples in FiftyOne and load them into CVAT in just one Python command.

```javascript
results = unique_view.annotate(
    "annotation_key",
    label_type="detections",
    label_field="ground_truth",
    classes=["airplane", "apple", …],
    backend="cvat",
    launch_editor=True,
)
```

Since this annotation process can take some time, we will want to make sure that our dataset is [persisted in FiftyOne](https://voxel51.com/docs/fiftyone/user_guide/using_datasets.html#dataset-persistence) so that we can load it again at some point in the future when the annotation process is complete.

```javascript
dataset.persistent = True

# Optionally give it a custom name
dataset.name = "cvat-fiftyone-demo"

# In the future in a new Python process
dataset = fo.load_dataset("cvat-fiftyone-demo")
```

After our data is uploaded into CVAT, a web browser page should be opened. We will see the main annotation window, where we can create, modify, and delete annotations. There are different tools available on this window toolbar, so we can draw polygons, rectangles, masks, and several other figures. In the object detection task, the primary annotation type is the bounding box. Let’s draw one using the corresponding tool from the toolbar.  

![](/assets/blog/data-centric/onbofuxofewikwd4cukc6rhltahxcafbojzdd5u6woqrkoe1mgehcalxubi20asbwpgroqsqo5lpfp5exfjc-okdxunaw5sgxspyq9rsgusj3h773shq-uomxnhwnpwhjyzyn1yrlkbg4udru7uyd89sodyxaduwea7wwarynp5uj-rg5ejshtbldu4yw.webp)

  
Now, we can set the label and other attributes for the created rectangle. In this case, we used the “cat” label. After we’ve finished annotating this object, we can continue annotating other objects and images the same way. After all objects are annotated, we save work by clicking the Save button. Then, we can click the Menu button above and the Open the task button in the menu to open the task overview page.

In CVAT, the data is organized into Projects, Tasks, and Jobs. Each Project represents a dataset with multiple subsets (or splits) and can have one or many Tasks. You can manage tasks inside a project, join them into subsets, and export and import the data. A Task represents an annotation assignment for a person or several people. The Task can be treated as a dataset, but its primary role is to organize and split the big workload into smaller chunks. Each Task is divided into Jobs to be annotated.

CVAT supports different scenarios. In typical scenarios the datasets are big - from hundreds to millions of images. Datasets like these are annotated in teams divided into squads with different assignments: annotating, and reviewing of the annotated data. In CVAT, we can do both these assignments. We can assign people to jobs using the Assignee field. If there is a person to review our work and we want the annotations to be reviewed, we need to change the job Stage to “validation”:  
  

![](/assets/blog/data-centric/xat795s0abe-g5kl3dnuug762fb8jd36k9sj7ryvfwfk9g06qfio4onnzzlzcaein7dcxuf6gm6w-g0pq0bt4uhpier2ob3kev5gy384xl3n-fhp7pndj-4pg0w660ymjciihqejjjgdvvtyfvy0jzn5b4n-cutmdw-lrkks-gqgr9jtlp-mgfeabvmc6q.webp)

Now, the reviewer can open the job and comment on the problems found. The user interface now will allow us to create Issues. The issues are just comments in the free form, though CVAT provides several options to mark common problems with annotation with just a single click.  
  

![](/assets/blog/data-centric/nhv0a-fuhydgfpcuj47xl-zfubcbtctrfzht1pu9hxyo78x2eyh6fq6ysycmqnml78mnaaso96ofiqibbypfilpcgxo1-wi8ayjgssoqqswyalmtkzbidke9nqmdywvrbhznhepg07edir394hgdhxjmmowxwqcs79kxg94t9msgh2elin9dp6o2t0wq.webp)

  
Once the review is finished, we click the Save button, and return back to the task page. If everything is annotated correctly, we can mark the job as accepted and move onto other tasks. If there are problems found during the review, we can switch the job back to the annotation stage and assign it back to the annotator again.

![](/assets/blog/data-centric/mige-2qie2tcozilb09ei4ruxfnwbsfmgnopicxpww4gscuh2kp51w5nx9wft8b65pltq6r0twbuppvrraraky0xlugrqq-sr2zmzsscelmaq81qlsllwgsvh-tfiuydokeq572dh4e0eahd2ayikoqathcwokimahgc3o2x9r4uib8o-u8l429qfan2g.webp)

![](/assets/blog/data-centric/pmgi818rryhavwvjh1fxglduwgprrlsczafldpz11ctyqhb5dwwjkkkhog7h5g9-yf54zqfqum31veq9vkp3j1ubd0igbelkz0hljg7vzlixwcaqyz19gm5ch-0apnywqkfjge8ycnaojflzqss3jdmhs4e9hcqugmk6giyzuv1tegtistbblfurisjgag.webp)

  
Now, the annotator will be able to fix the problems and leave comments on the issues. This process can take several turns before the dataset is annotated correctly.

When we finish annotating this batch of samples we can again use the [CVAT and FiftyOne integration](https://voxel51.com/docs/fiftyone/integrations/cvat.html#loading-annotations) to easily load the updated annotations back into FiftyOne.

```javascript
unique_view.load_annotations("annotation_key")
```

#### Dataset Improvement

With the annotations loaded into our FiftyOne dataset, we can make use of the [powerful querying and evaluation capabilities](https://voxel51.com/docs/fiftyone/user_guide/using_views.html) that FiftyOne provides. You can use them in the FiftyOne Python SDK and the FiftyOne App to analyze the quality of the annotations and the dataset as a whole. Dataset quality is a fairly vague concept that can depend on several factors, such as the accuracy of labels, spatial tightness of bounding boxes, class hierarchy in the annotation schema, “difficulty” of samples, inclusion of edge cases, and more. However, with FiftyOne, you can easily analyze any number of different measures of “dataset quality”.

For example, in object detection datasets, having the same object annotated multiple times with duplicate bounding boxes is detrimental to model performance. We can use FiftyOne to [automatically find potential duplicate bounding boxes](https://voxel51.com/docs/fiftyone/recipes/remove_duplicate_annos.html) based on the IoU overlap between them, and then visually analyze if it actually is a duplicate or if it is just two closely overlapping objects.

```javascript
import fiftyone.utils.iou as foui
from fiftyone import ViewField as F

foui.compute_max_ious(
    dataset,
    "ground_truth",
    iou_attr="max_iou",
    classwise=True,
)

dups_view = dataset.filter_labels(
    "ground_truth", F("max_iou") > 0.75
)
session.view = dups_view
```

We can then [tag these samples](https://voxel51.com/docs/fiftyone/user_guide/app.html#tags-and-tagging) in the FiftyOne App as needing reannotation in CVAT.

![](/assets/blog/data-centric/ffg2tv5qefuqqlg6ozx6ltgpzozgctdj3bpbdfbdg442u6ibpo8bpr80qq-2ispige6puhtxek-kmd11xe68zihelqb3d-2ppxoewd8y1wb-zthvk38q8w5rb2g8okfgpyebapf-6jziahih9gbis29ilk0rha0ciyw15qkudftp80vqasekxrfbk4qnvw.webp)

Note: Other workflows FiftyOne provides to assess your dataset quality include methods to [evaluate the performance of you model](https://voxel51.com/docs/fiftyone/user_guide/evaluation.html), ways to [analyze embeddings](https://voxel51.com/docs/fiftyone/tutorials/image_embeddings.html), a [measure of the likelihood of annotation mistakes](https://voxel51.com/docs/fiftyone/user_guide/brain.html#label-mistakes), and [more](https://voxel51.com/docs/fiftyone/user_guide/brain.html).

Using the FiftyOne and CVAT integration, we can send only the tagged samples over to CVAT and reannotate them.

```javascript
reannotate_view = dataset.match_tags("needs_reannotation")
results = reannotate_view.annotate(
    "reannotation",
    label_field="ground_truth",
    backend="cvat",
)
```

![](/assets/blog/data-centric/yue4964f0vy-lo4diswo8fivl0tchlcx2nun2fgrmnwluv-bcqe7rsszi0tbov0g4rcqbiwo8gg40gvuf7iqu9zhlp1v9xdazrvrjvfhdpa8vmipyk3g70d0fc-m-ebsrzwwqkn0gjxmjcrkv4zsucg5tx-ioypulnspwn9iu9igbey0xv0yps1trv7z6g.webp)

We can then load these annotations back into FiftyOne from CVAT with more confidence in the quality of our dataset. We can also [export the created dataset](https://docs.cvat.ai/docs/manual/advanced/formats/) into any of [the common formats](https://docs.cvat.ai/docs/manual/advanced/formats/), including MS COCO, PASCAL VOC, and ImageNet, to be used in a model training framework directly from CVAT:  
  

![](/assets/blog/data-centric/zme4b2cpmbofrwi-fwk-xv7wn-f7m9isibwgnmeqe5cpxeyng5ecdmanuueatuqikcd-no-fcmwqwofznbrp6vp3ktabj03-aapnamhzjlibr7ee3am2j7uwvizxhmowubatnmzdsorbvugtkpv4le2q17d4g7qgz6n9xnnj-kqtgequlil3jsdyp73pmq.webp)

#### Next Steps

Now that we have an annotated dataset of sufficiently high quality, the next step is to start training a model. [There](https://voxel51.com/docs/fiftyone/tutorials/detectron2.html) [are](https://voxel51.com/docs/fiftyone/integrations/lightning_flash.html) [many](https://towardsdatascience.com/stop-wasting-time-with-pytorch-datasets-17cac2c22fa8) [ways](https://voxel51.com/docs/fiftyone/user_guide/export_datasets.html#tfobjectdetectiondataset) you can train models by integrating FiftyOne datasets into your existing model training workflows or [using CVAT to create a dataset](https://docs.cvat.ai/docs/manual/advanced/formats/) ready for use.

However, the process doesn’t stop after the model is trained. This is just the beginning. As you evaluate your model performance, you will find failure modes of the model that can indicate a need for further annotation improvements or for additional data to add to your datasets to cover a wider range of scenarios.

This process of dataset curation, annotation, training, and dataset improvement is the heart of data-centric AI and is a continuous cycle that will lead to improved model performance. Additionally, this process is necessary for any production models to prevent them from becoming out of date as the data distribution shifts over time

#### Summary

In the current age of AI, and especially in the computer vision domain, data is king. Following a data-centric mindset and focusing on improving the quality of datasets is the most surefire way to improve the performance of your models. To that end, there are several open-source tools that have been built with data-centric AI in mind. [FiftyOne](https://fiftyone.ai/) and [CVAT](https://www.cvat.ai/) are two leading open-source tools in this space. On top of that, they are tightly integrated, allowing you to explore, visualize, and understand your datasets and their shortcomings, as well as to take action and efficiently annotate and improve your labels to start building better models.
